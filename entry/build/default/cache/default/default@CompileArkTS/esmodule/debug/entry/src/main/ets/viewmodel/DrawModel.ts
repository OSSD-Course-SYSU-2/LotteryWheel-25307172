import CommonConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/CommonConstants";
import { EnumeratedValue } from "@bundle:com.example.canvascomponent/entry/ets/common/constants/CommonConstants";
import ColorConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/ColorConstants";
import PrizeData, { PrizeType } from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/PrizeData";
import FillArcData from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/FillArcData";
import Logger from "@bundle:com.example.canvascomponent/entry/ets/common/utils/Logger";
import CheckEmptyUtils from "@bundle:com.example.canvascomponent/entry/ets/common/utils/CheckEmptyUtils";
/**
 * Prize text info for multi-line display.
 */
class PrizeTextInfo {
    line1: string = ''; // 第一行（平台名或金额）
    line2: string = ''; // 第二行（券/现金）
    icon: string = ''; // 图标
    isHighValue: boolean = false; // 是否高额现金
}
/**
 * Canvas drawing method class.
 */
export default class DrawModel {
    private startAngle: number = 0;
    private avgAngle: number = CommonConstants.CIRCLE / CommonConstants.COUNT;
    private screenWidth: number = 0;
    private screenHeight: number = 0;
    private canvasContext?: CanvasRenderingContext2D;
    // ==================== 字号配置 ====================
    // 动态字号系数：半径 × 0.34（适中字体大小，清晰可读）
    private readonly FONT_SIZE_FACTOR: number = 0.34;
    // 行间距系数：字号 × 0.28（增大行间距，避免重叠）
    private readonly LINE_SPACING_FACTOR: number = 0.28;
    /**
     * Draw the raffle round turntable.
     */
    draw(canvasContext: CanvasRenderingContext2D, screenWidth: number, screenHeight: number) {
        if (CheckEmptyUtils.isEmptyObj(canvasContext)) {
            Logger.error('[DrawModel][draw] canvasContext is empty.');
            return;
        }
        this.canvasContext = canvasContext;
        this.screenWidth = screenWidth;
        this.screenHeight = screenHeight;
        // 重置起始角度，确保每次绘制都从正确的位置开始
        this.startAngle = 0;
        this.canvasContext.clearRect(0, 0, this.screenWidth, screenHeight);
        this.canvasContext.translate(this.screenWidth / CommonConstants.TWO, screenHeight / CommonConstants.TWO);
        this.drawFlower();
        this.drawOutCircle();
        this.drawInnerCircle();
        this.drawInnerArc();
        this.drawArcText();
        this.canvasContext.translate(-this.screenWidth / CommonConstants.TWO, -screenHeight / CommonConstants.TWO);
    }
    /**
     * Method of drawing arcs.
     */
    fillArc(fillArcData: FillArcData, fillColor: string) {
        if (CheckEmptyUtils.isEmptyObj(fillArcData) || CheckEmptyUtils.isEmptyStr(fillColor)) {
            Logger.error('[DrawModel][fillArc] fillArcData or fillColor is empty.');
            return;
        }
        if (this.canvasContext !== undefined) {
            this.canvasContext.beginPath();
            this.canvasContext.fillStyle = fillColor;
            this.canvasContext.arc(fillArcData.x, fillArcData.y, fillArcData.radius, fillArcData.startAngle, fillArcData.endAngle);
            this.canvasContext.fill();
        }
    }
    /**
     * Painted outer disc petal.
     */
    drawFlower() {
        let beginAngle = this.startAngle + this.avgAngle;
        const pointY = this.screenWidth * CommonConstants.FLOWER_POINT_Y_RATIOS;
        const radius = this.screenWidth * CommonConstants.FLOWER_RADIUS_RATIOS;
        const innerRadius = this.screenWidth * CommonConstants.FLOWER_INNER_RATIOS;
        for (let i = 0; i < CommonConstants.COUNT; i++) {
            this.canvasContext?.save();
            this.canvasContext?.rotate(beginAngle * Math.PI / CommonConstants.HALF_CIRCLE);
            this.fillArc(new FillArcData(0, -pointY, radius, 0, Math.PI * CommonConstants.TWO), ColorConstants.FLOWER_OUT_COLOR);
            this.fillArc(new FillArcData(0, -pointY, innerRadius, 0, Math.PI * CommonConstants.TWO), ColorConstants.FLOWER_INNER_COLOR);
            beginAngle += this.avgAngle;
            this.canvasContext?.restore();
        }
    }
    /**
     * Draw outer disc, small circle.
     */
    drawOutCircle() {
        this.fillArc(new FillArcData(0, 0, this.screenWidth * CommonConstants.OUT_CIRCLE_RATIOS, 0, Math.PI * CommonConstants.TWO), ColorConstants.OUT_CIRCLE_COLOR);
        let beginAngle = this.startAngle;
        for (let i = 0; i < CommonConstants.SMALL_CIRCLE_COUNT; i++) {
            this.canvasContext?.save();
            this.canvasContext?.rotate(beginAngle * Math.PI / CommonConstants.HALF_CIRCLE);
            this.fillArc(new FillArcData(this.screenWidth * CommonConstants.SMALL_CIRCLE_RATIOS, 0, CommonConstants.SMALL_CIRCLE_RADIUS, 0, Math.PI * CommonConstants.TWO), ColorConstants.WHITE_COLOR);
            beginAngle = beginAngle + CommonConstants.CIRCLE / CommonConstants.SMALL_CIRCLE_COUNT;
            this.canvasContext?.restore();
        }
    }
    /**
     * Draw the inner disc.
     */
    drawInnerCircle() {
        this.fillArc(new FillArcData(0, 0, this.screenWidth * CommonConstants.INNER_CIRCLE_RATIOS, 0, Math.PI * CommonConstants.TWO), ColorConstants.INNER_CIRCLE_COLOR);
        this.fillArc(new FillArcData(0, 0, this.screenWidth * CommonConstants.INNER_WHITE_CIRCLE_RATIOS, 0, Math.PI * CommonConstants.TWO), ColorConstants.WHITE_COLOR);
    }
    /**
     * Draw the interior fan-shaped raffle area.
     */
    drawInnerArc() {
        let colors = ColorConstants.ARC_COLORS;
        let radius = this.screenWidth * CommonConstants.INNER_ARC_RATIOS;
        for (let i = 0; i < CommonConstants.COUNT; i++) {
            this.fillArc(new FillArcData(0, 0, radius, this.startAngle * Math.PI / CommonConstants.HALF_CIRCLE, (this.startAngle + this.avgAngle) * Math.PI / CommonConstants.HALF_CIRCLE), colors[i]);
            this.canvasContext?.lineTo(0, 0);
            this.canvasContext?.fill();
            this.startAngle += this.avgAngle;
        }
    }
    /**
     * Get prize text info for display.
     * 奖项顺序（消费券与现金交叉分布）：
     * 0. 淘宝500元券 (权重 26.67)
     * 1. 100元现金 (权重 0.2)
     * 2. 京东100元券 (权重 26.67)
     * 3. 50元现金 (权重 0.8)
     * 4. 拼多多3元券 (权重 26.67)
     * 5. 1元现金 (权重 10)
     * 6. 10元现金 (权重 3)
     * 7. 5元现金 (权重 6)
     */
    getPrizeTextInfo(index: number): PrizeTextInfo {
        let info: PrizeTextInfo = new PrizeTextInfo();
        switch (index) {
            case 0: // 淘宝500元券
                info.line1 = '淘宝';
                info.line2 = '500元券';
                info.icon = '🛒';
                info.isHighValue = false;
                break;
            case 1: // 100元现金 (高额)
                info.line1 = '¥100';
                info.line2 = '现金';
                info.icon = '💰';
                info.isHighValue = true;
                break;
            case 2: // 京东100元券
                info.line1 = '京东';
                info.line2 = '100元券';
                info.icon = '🛍️';
                info.isHighValue = false;
                break;
            case 3: // 50元现金
                info.line1 = '¥50';
                info.line2 = '现金';
                info.icon = '💵';
                info.isHighValue = false;
                break;
            case 4: // 拼多多3元券
                info.line1 = '拼多多';
                info.line2 = '3元券';
                info.icon = '🎁';
                info.isHighValue = false;
                break;
            case 5: // 1元现金
                info.line1 = '¥1';
                info.line2 = '现金';
                info.icon = '💵';
                info.isHighValue = false;
                break;
            case 6: // 10元现金
                info.line1 = '¥10';
                info.line2 = '现金';
                info.icon = '💵';
                info.isHighValue = false;
                break;
            case 7: // 5元现金
                info.line1 = '¥5';
                info.line2 = '现金';
                info.icon = '💵';
                info.isHighValue = false;
                break;
            default:
                info.line1 = '¥1';
                info.line2 = '现金';
                info.icon = '💵';
                info.isHighValue = false;
                break;
        }
        return info;
    }
    /**
     * Draw text in the internal fan area with multi-line support.
     */
    drawArcText() {
        // 重置起始角度，确保文字绘制从正确的位置开始
        let textStartAngle = 0;
        for (let i = 0; i < CommonConstants.COUNT; i++) {
            let textInfo = this.getPrizeTextInfo(i);
            let sectorCenterAngle = textStartAngle + this.avgAngle / 2;
            this.drawSectorText(textInfo, sectorCenterAngle, i);
            textStartAngle += this.avgAngle;
        }
    }
    /**
     * Draw text for a single sector with multi-line support.
     * 纯黑文字，无描边，图标与第一行文字同大
     */
    drawSectorText(textInfo: PrizeTextInfo, centerAngle: number, sectorIndex: number) {
        if (this.canvasContext === undefined) {
            return;
        }
        // 计算转盘半径
        let wheelRadius = this.screenWidth * CommonConstants.INNER_ARC_RATIOS;
        // 动态字号计算：基础字号 = 转盘半径 × 字号系数
        let baseFontSize = Math.floor(wheelRadius * this.FONT_SIZE_FACTOR);
        // 确保最小字号（适中大小，清晰可读）
        baseFontSize = Math.max(baseFontSize, 32);
        // 输出调试信息
        Logger.info(`[DrawModel] wheelRadius: ${wheelRadius}, FONT_SIZE_FACTOR: ${this.FONT_SIZE_FACTOR}, baseFontSize: ${baseFontSize}`);
        // 高额现金使用稍大字号（轻微增幅，避免超出范围）
        let fontSize = textInfo.isHighValue ? Math.floor(baseFontSize * 1.05) : baseFontSize;
        let smallFontSize = Math.floor(fontSize * 0.75);
        // 图标与第一行文字同大
        let iconFontSize = fontSize;
        // 文字位置半径（在扇区中心位置，适中位置避免超出）
        let textRadius = wheelRadius * 0.52;
        let angleRad = centerAngle * Math.PI / CommonConstants.HALF_CIRCLE;
        // Calculate text position (保持原有坐标系，确保转盘外观不变)
        let textX = Math.cos(angleRad) * textRadius;
        let textY = -Math.sin(angleRad) * textRadius;
        // 纯黑文字颜色
        let textColor = '#000000';
        // 行间距 = 字号 × 0.3
        let lineSpacing = fontSize * this.LINE_SPACING_FACTOR;
        this.canvasContext.save();
        // Move to text position
        this.canvasContext.translate(textX, textY);
        // Rotate text to be readable (perpendicular to radius)
        let rotationAngle = -angleRad + Math.PI / 2;
        this.canvasContext.rotate(rotationAngle);
        this.canvasContext.textAlign = 'center';
        this.canvasContext.textBaseline = 'middle';
        this.canvasContext.fillStyle = textColor;
        // 图标与第一行之间的间距（减小使粗体字上移，但保持适当距离）
        let iconToLine1Spacing = lineSpacing * 0.7;
        // 计算垂直偏移，使文字垂直居中
        let totalHeight = iconFontSize + iconToLine1Spacing + fontSize + lineSpacing + smallFontSize;
        let startY = -totalHeight / 2;
        // Draw icon（无描边，仅使用 fillText）
        this.canvasContext.font = `${iconFontSize}px sans-serif`;
        this.canvasContext.fillText(textInfo.icon, 0, startY + iconFontSize / 2);
        // Draw first line（无描边，仅使用 fillText）
        this.canvasContext.font = `bold ${fontSize}px sans-serif`;
        let line1Y = startY + iconFontSize + iconToLine1Spacing;
        this.canvasContext.fillText(textInfo.line1, 0, line1Y);
        // Draw second line（无描边，仅使用 fillText）
        this.canvasContext.font = `${smallFontSize}px sans-serif`;
        let line2Y = line1Y + lineSpacing;
        this.canvasContext.fillText(textInfo.line2, 0, line2Y);
        // Draw special indicator for high value prize（移除"★大奖★"避免超出范围）
        // if (textInfo.isHighValue) {
        //   this.canvasContext.fillStyle = '#FF4500';
        //   this.canvasContext.font = `bold ${Math.floor(smallFontSize * 0.9)}px sans-serif`;
        //   let line3Y = line2Y + lineSpacing * 0.8;
        //   this.canvasContext.fillText('★大奖★', 0, line3Y);
        // }
        this.canvasContext.restore();
    }
    /**
     * Generate weighted random index based on probability weights.
     */
    getWeightedRandomIndex(): number {
        const weights = CommonConstants.PRIZE_WEIGHTS;
        const totalWeight = weights.reduce((sum, w) => sum + w, 0);
        let random = Math.random() * totalWeight;
        let cumulative = 0;
        for (let i = 0; i < weights.length; i++) {
            cumulative += weights[i];
            if (random <= cumulative) {
                return i;
            }
        }
        return weights.length - 1;
    }
    /**
     * Calculate the rotation angle for the wheel to stop at the target prize.
     *
     * 角度坐标系说明：
     * - Canvas arc() 使用屏幕坐标系：0°=三点钟方向，顺时针为正
     * - 扇区绘制：从 0° 开始，顺时针绘制，每个扇区 45°
     * - 文字绘制：textY = -Math.sin(angleRad)，Y轴翻转
     * - 文字实际显示位置 = 360° - 扇区中心角度（因为Y轴翻转）
     * - 指针位置：固定在十二点钟方向，屏幕坐标系中对应 270°
     *
     * 计算逻辑：
     * - 扇区 i 的中心角度：i * 45° + 22.5°
     * - 文字实际显示位置：360° - (i * 45° + 22.5°)
     * - 转盘顺时针旋转 θ 度后，文字位置变为：360° - (i * 45° + 22.5°) - θ
     * - 要让指针指向文字：360° - (i * 45° + 22.5°) - θ = 270°
     * - 解得：θ = 90° - (i * 45° + 22.5°)
     */
    calculateRotationAngle(prizeIndex: number): number {
        const sectorAngle = CommonConstants.CIRCLE / CommonConstants.COUNT; // 45°
        const sectorCenterAngle = prizeIndex * sectorAngle + sectorAngle / 2; // 扇区中心角度
        // 文字实际显示位置（因为Y轴翻转）
        const textDisplayAngle = CommonConstants.CIRCLE - sectorCenterAngle;
        // 指针在十二点钟方向，屏幕坐标系中对应 270°
        const pointerAngle = 270;
        // 计算转盘需要旋转的角度，使指针指向目标文字
        // 转盘旋转θ度后，文字位置 = textDisplayAngle + θ
        // 要让指针指向文字：textDisplayAngle + θ = pointerAngle
        // 所以：θ = pointerAngle - textDisplayAngle
        let rotationAngle = pointerAngle - textDisplayAngle;
        // 确保角度在 0-360 范围内
        if (rotationAngle < 0) {
            rotationAngle += CommonConstants.CIRCLE;
        }
        // 输出调试日志
        Logger.info(`[DrawModel] calculateRotationAngle: prizeIndex=${prizeIndex}, sectorCenterAngle=${sectorCenterAngle}°, textDisplayAngle=${textDisplayAngle}°, rotationAngle=${rotationAngle}°`);
        return rotationAngle;
    }
    /**
     * Displaying information about prizes.
     */
    showPrizeData(randomAngle: number): PrizeData {
        const prizeIndex = this.getWeightedRandomIndex();
        return this.getPrizeData(prizeIndex + 1);
    }
    /**
     * Obtaining information about prizes.
     * 奖项顺序（消费券与现金交叉分布）：
     * 1. 淘宝500元券 (权重 26.67)
     * 2. 100元现金 (权重 0.2)
     * 3. 京东100元券 (权重 26.67)
     * 4. 50元现金 (权重 0.8)
     * 5. 拼多多3元券 (权重 26.67)
     * 6. 1元现金 (权重 10)
     * 7. 10元现金 (权重 3)
     * 8. 5元现金 (权重 6)
     */
    getPrizeData(scopeNum: number): PrizeData {
        let prizeData: PrizeData = new PrizeData();
        switch (scopeNum) {
            case EnumeratedValue.ONE:
                // 淘宝500元券
                prizeData.displayName = '淘宝500元券';
                prizeData.message = '恭喜抽到淘宝500元消费券！是否前往淘宝使用？';
                prizeData.prizeType = PrizeType.COUPON;
                prizeData.platformName = '淘宝';
                prizeData.redirectUrl = 'https://m.taobao.com';
                break;
            case EnumeratedValue.TWO:
                // 100元现金 (高额)
                prizeData.displayName = '100元现金';
                prizeData.message = '恭喜获得100元现金大奖！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 100;
                break;
            case EnumeratedValue.THREE:
                // 京东100元券
                prizeData.displayName = '京东100元券';
                prizeData.message = '恭喜抽到京东100元消费券！是否前往京东使用？';
                prizeData.prizeType = PrizeType.COUPON;
                prizeData.platformName = '京东';
                prizeData.redirectUrl = 'https://m.jd.com';
                break;
            case EnumeratedValue.FOUR:
                // 50元现金
                prizeData.displayName = '50元现金';
                prizeData.message = '恭喜获得50元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 50;
                break;
            case EnumeratedValue.FIVE:
                // 拼多多3元券
                prizeData.displayName = '拼多多3元券';
                prizeData.message = '恭喜抽到拼多多3元消费券！是否前往拼多多使用？';
                prizeData.prizeType = PrizeType.COUPON;
                prizeData.platformName = '拼多多';
                prizeData.redirectUrl = 'https://m.pinduoduo.com';
                break;
            case EnumeratedValue.SIX:
                // 1元现金
                prizeData.displayName = '1元现金';
                prizeData.message = '恭喜获得1元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 1;
                break;
            case EnumeratedValue.SEVEN:
                // 10元现金
                prizeData.displayName = '10元现金';
                prizeData.message = '恭喜获得10元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 10;
                break;
            case EnumeratedValue.EIGHT:
                // 5元现金
                prizeData.displayName = '5元现金';
                prizeData.message = '恭喜获得5元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 5;
                break;
            default:
                prizeData.displayName = '1元现金';
                prizeData.message = '恭喜获得1元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 1;
                break;
        }
        return prizeData;
    }
}
