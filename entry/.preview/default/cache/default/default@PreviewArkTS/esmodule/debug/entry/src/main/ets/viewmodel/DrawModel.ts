import CommonConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/CommonConstants";
import { EnumeratedValue } from "@bundle:com.example.canvascomponent/entry/ets/common/constants/CommonConstants";
import ColorConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/ColorConstants";
import StyleConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/StyleConstants";
import PrizeData, { PrizeType } from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/PrizeData";
import FillArcData from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/FillArcData";
import Logger from "@bundle:com.example.canvascomponent/entry/ets/common/utils/Logger";
import CheckEmptyUtils from "@bundle:com.example.canvascomponent/entry/ets/common/utils/CheckEmptyUtils";
/**
 * Canvas drawing method class.
 */
export default class DrawModel {
    private startAngle: number = 0;
    private avgAngle: number = CommonConstants.CIRCLE / CommonConstants.COUNT;
    private screenWidth: number = 0;
    private canvasContext?: CanvasRenderingContext2D;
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
     * Draw text in the internal fan area.
     */
    drawArcText() {
        if (this.canvasContext !== undefined) {
            this.canvasContext.textAlign = CommonConstants.TEXT_ALIGN;
            this.canvasContext.textBaseline = CommonConstants.TEXT_BASE_LINE;
            this.canvasContext.fillStyle = ColorConstants.TEXT_COLOR;
            this.canvasContext.font = StyleConstants.ARC_TEXT_SIZE + CommonConstants.CANVAS_FONT;
        }
        // 奖品显示名称
        let textArrays = [
            '淘宝500元券',
            '京东100元券',
            '拼多多3元券',
            '100元现金',
            '50元现金',
            '20元现金',
            '10元现金',
            '5元现金'
        ];
        let arcTextStartAngle = CommonConstants.ARC_START_ANGLE;
        let arcTextEndAngle = CommonConstants.ARC_END_ANGLE;
        for (let i = 0; i < CommonConstants.COUNT; i++) {
            this.drawCircularText(textArrays[i], (this.startAngle + arcTextStartAngle) * Math.PI / CommonConstants.HALF_CIRCLE, (this.startAngle + arcTextEndAngle) * Math.PI / CommonConstants.HALF_CIRCLE);
            this.startAngle += this.avgAngle;
        }
    }
    /**
     * Draw Arc Text.
     */
    drawCircularText(textString: string, startAngle: number, endAngle: number) {
        if (CheckEmptyUtils.isEmptyStr(textString)) {
            Logger.error('[DrawModel][drawCircularText] textString is empty.');
            return;
        }
        class CircleText {
            x: number = 0;
            y: number = 0;
            radius: number = 0;
        }
        let circleText: CircleText = {
            x: 0,
            y: 0,
            radius: this.screenWidth * CommonConstants.INNER_ARC_RATIOS
        };
        let radius = circleText.radius - circleText.radius / CommonConstants.COUNT;
        let angleDecrement = (startAngle - endAngle) / (textString.length - 1);
        let angle = startAngle;
        let index = 0;
        let character: string;
        while (index < textString.length) {
            character = textString.charAt(index);
            this.canvasContext?.save();
            this.canvasContext?.beginPath();
            this.canvasContext?.translate(circleText.x + Math.cos(angle) * radius, circleText.y - Math.sin(angle) * radius);
            this.canvasContext?.rotate(Math.PI / CommonConstants.TWO - angle);
            this.canvasContext?.fillText(character, 0, 0);
            angle -= angleDecrement;
            index++;
            this.canvasContext?.restore();
        }
    }
    /**
     * Generate weighted random index based on probability weights.
     * This implements the differentiated probability logic.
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
     * Convert prize index to angle.
     */
    indexToAngle(prizeIndex: number): number {
        // Each sector occupies avgAngle degrees
        // Return the center angle of the sector
        return (prizeIndex + 0.5) * this.avgAngle;
    }
    /**
     * Displaying information about prizes.
     * Uses weighted random selection for differentiated probability.
     */
    showPrizeData(randomAngle: number): PrizeData {
        // Use weighted random selection instead of uniform random
        const prizeIndex = this.getWeightedRandomIndex();
        return this.getPrizeData(prizeIndex + 1);
    }
    /**
     * Obtaining information about prizes.
     *
     * Prize mapping:
     * 1 - 淘宝500元券 (消费券)
     * 2 - 京东100元券 (消费券)
     * 3 - 拼多多3元券 (消费券)
     * 4 - 100元现金 (现金)
     * 5 - 50元现金 (现金)
     * 6 - 20元现金 (现金)
     * 7 - 10元现金 (现金)
     * 8 - 5元现金 (现金)
     */
    getPrizeData(scopeNum: number): PrizeData {
        let prizeData: PrizeData = new PrizeData();
        switch (scopeNum) {
            case EnumeratedValue.ONE:
                // 淘宝500元券
                prizeData.displayName = '淘宝500元券';
                prizeData.message = '恭喜抽到淘宝的消费券，是否要前往淘宝使用？';
                prizeData.prizeType = PrizeType.COUPON;
                prizeData.platformName = '淘宝';
                prizeData.redirectUrl = 'https://www.taobao.com';
                break;
            case EnumeratedValue.TWO:
                // 京东100元券
                prizeData.displayName = '京东100元券';
                prizeData.message = '恭喜抽到京东的消费券，是否要前往京东使用？';
                prizeData.prizeType = PrizeType.COUPON;
                prizeData.platformName = '京东';
                prizeData.redirectUrl = 'https://www.jd.com';
                break;
            case EnumeratedValue.THREE:
                // 拼多多3元券
                prizeData.displayName = '拼多多3元券';
                prizeData.message = '恭喜抽到拼多多的消费券，是否要前往拼多多使用？';
                prizeData.prizeType = PrizeType.COUPON;
                prizeData.platformName = '拼多多';
                prizeData.redirectUrl = 'https://www.pinduoduo.com';
                break;
            case EnumeratedValue.FOUR:
                // 100元现金
                prizeData.displayName = '100元现金';
                prizeData.message = '恭喜获得100元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 100;
                break;
            case EnumeratedValue.FIVE:
                // 50元现金
                prizeData.displayName = '50元现金';
                prizeData.message = '恭喜获得50元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 50;
                break;
            case EnumeratedValue.SIX:
                // 20元现金
                prizeData.displayName = '20元现金';
                prizeData.message = '恭喜获得20元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 20;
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
                prizeData.displayName = '5元现金';
                prizeData.message = '恭喜获得5元现金奖励！';
                prizeData.prizeType = PrizeType.CASH;
                prizeData.cashAmount = 5;
                break;
        }
        return prizeData;
    }
}
