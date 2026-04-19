if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface PrizeDialog_Params {
    prizeData?: PrizeData;
    enableFlag?: boolean;
    screenWidth?: number;
    screenHeight?: number;
    controller?: CustomDialogController;
    settings?: RenderingContextSettings;
    ctx?: CanvasRenderingContext2D;
    canvasWidth?: number;
    canvasHeight?: number;
    animationTimer?: number;
    confettiParticles?: ConfettiParticle[];
    hasStarted?: boolean;
}
import { PrizeType } from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/PrizeData";
import type PrizeData from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/PrizeData";
import router from "@ohos:router";
// 彩带粒子类 - 增强版
class ConfettiParticle {
    x: number = 0; // x 位置
    y: number = 0; // y 位置
    color: string = '#FF0000'; // 颜色
    speed: number = 5; // 下落速度
    rotation: number = 0; // 旋转角度
    rotationSpeed: number = 0; // 旋转速度
    drift: number = 0; // 水平飘移速度
    wobble: number = 0; // 摇摆幅度
    wobbleSpeed: number = 0; // 摇摆速度
    width: number = 10; // 宽度
    height: number = 6; // 高度
    shape: number = 0; // 形状：0=矩形，1=细长条
}
export default class PrizeDialog extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__prizeData = new SynchedPropertyObjectTwoWayPU(params.prizeData, this, "prizeData");
        this.__enableFlag = new SynchedPropertySimpleTwoWayPU(params.enableFlag, this, "enableFlag");
        this.__screenWidth = this.createStorageLink('screenWidth', 400, "screenWidth");
        this.__screenHeight = this.createStorageLink('screenHeight', 800, "screenHeight");
        this.controller = undefined;
        this.settings = new RenderingContextSettings(true);
        this.ctx = new CanvasRenderingContext2D(this.settings);
        this.canvasWidth = 0;
        this.canvasHeight = 0;
        this.animationTimer = -1;
        this.confettiParticles = [];
        this.hasStarted = false;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: PrizeDialog_Params) {
        if (params.controller !== undefined) {
            this.controller = params.controller;
        }
        if (params.settings !== undefined) {
            this.settings = params.settings;
        }
        if (params.ctx !== undefined) {
            this.ctx = params.ctx;
        }
        if (params.canvasWidth !== undefined) {
            this.canvasWidth = params.canvasWidth;
        }
        if (params.canvasHeight !== undefined) {
            this.canvasHeight = params.canvasHeight;
        }
        if (params.animationTimer !== undefined) {
            this.animationTimer = params.animationTimer;
        }
        if (params.confettiParticles !== undefined) {
            this.confettiParticles = params.confettiParticles;
        }
        if (params.hasStarted !== undefined) {
            this.hasStarted = params.hasStarted;
        }
    }
    updateStateVars(params: PrizeDialog_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__prizeData.purgeDependencyOnElmtId(rmElmtId);
        this.__enableFlag.purgeDependencyOnElmtId(rmElmtId);
        this.__screenWidth.purgeDependencyOnElmtId(rmElmtId);
        this.__screenHeight.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__prizeData.aboutToBeDeleted();
        this.__enableFlag.aboutToBeDeleted();
        this.__screenWidth.aboutToBeDeleted();
        this.__screenHeight.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __prizeData: SynchedPropertySimpleOneWayPU<PrizeData>;
    get prizeData() {
        return this.__prizeData.get();
    }
    set prizeData(newValue: PrizeData) {
        this.__prizeData.set(newValue);
    }
    private __enableFlag: SynchedPropertySimpleTwoWayPU<boolean>;
    get enableFlag() {
        return this.__enableFlag.get();
    }
    set enableFlag(newValue: boolean) {
        this.__enableFlag.set(newValue);
    }
    private __screenWidth: ObservedPropertyAbstractPU<number>;
    get screenWidth() {
        return this.__screenWidth.get();
    }
    set screenWidth(newValue: number) {
        this.__screenWidth.set(newValue);
    }
    private __screenHeight: ObservedPropertyAbstractPU<number>;
    get screenHeight() {
        return this.__screenHeight.get();
    }
    set screenHeight(newValue: number) {
        this.__screenHeight.set(newValue);
    }
    private controller?: CustomDialogController;
    setController(ctr: CustomDialogController) {
        this.controller = ctr;
    }
    private settings: RenderingContextSettings;
    private ctx: CanvasRenderingContext2D;
    private canvasWidth: number;
    private canvasHeight: number;
    private animationTimer: number;
    private confettiParticles: ConfettiParticle[];
    private hasStarted: boolean;
    aboutToAppear() {
        // 使用屏幕尺寸作为 Canvas 尺寸
        this.canvasWidth = this.screenWidth;
        this.canvasHeight = this.screenHeight;
        console.error(`📱 PrizeDialog 初始化，屏幕尺寸: ${this.canvasWidth} x ${this.canvasHeight}`);
    }
    aboutToDisappear() {
        // 清理动画
        if (this.animationTimer !== -1) {
            clearInterval(this.animationTimer);
            this.animationTimer = -1;
        }
    }
    /**
     * 简单彩带特效实现
     */
    startSimpleConfetti(): void {
        if (this.hasStarted) {
            return; // 防止重复启动
        }
        this.hasStarted = true;
        console.error(`🚀 彩带特效启动，Canvas 尺寸: ${this.canvasWidth} x ${this.canvasHeight}`);
        // 延迟启动动画，确保 Canvas 已准备好
        setTimeout(() => {
            this.initConfetti();
        }, 200);
    }
    /**
     * 初始化彩带粒子
     */
    initConfetti(): void {
        if (this.canvasWidth <= 0 || this.canvasHeight <= 0) {
            console.error('❌ Canvas 尺寸无效，无法绘制彩带');
            return;
        }
        console.error(`✅ 开始生成彩带粒子，数量: 120`);
        // 高饱和度颜色数组 - 更丰富的颜色
        const colors: string[] = [
            '#FF3B30',
            '#FF9500',
            '#FFCC00',
            '#34C759',
            '#007AFF',
            '#AF52DE',
            '#FF2D55',
            '#00C7BE',
            '#FF6B6B',
            '#4ECDC4',
            '#FFE66D',
            '#95E1D3' // 薄荷青
        ];
        // 生成 120 个粒子
        this.confettiParticles = [];
        for (let i = 0; i < 120; i++) {
            const particle = new ConfettiParticle();
            particle.x = Math.random() * this.canvasWidth;
            particle.y = -100 + Math.random() * (this.canvasHeight + 100); // 初始位置分布在整个屏幕
            particle.color = colors[Math.floor(Math.random() * colors.length)];
            particle.speed = 2 + Math.random() * 3; // 下落速度 2-5
            particle.rotation = Math.random() * 360; // 随机初始旋转角度
            particle.rotationSpeed = (Math.random() - 0.5) * 10; // 旋转速度 -5 到 5
            particle.drift = (Math.random() - 0.5) * 2; // 水平飘移 -1 到 1
            particle.wobble = Math.random() * 30; // 摇摆幅度 0-30
            particle.wobbleSpeed = 0.02 + Math.random() * 0.03; // 摇摆速度
            particle.width = 8 + Math.random() * 8; // 宽度 8-16
            particle.height = 4 + Math.random() * 4; // 高度 4-8
            particle.shape = Math.floor(Math.random() * 2); // 随机形状
            this.confettiParticles.push(particle);
        }
        this.animateConfetti();
    }
    /**
     * 彩带动画循环 - 持续循环下落
     */
    animateConfetti(): void {
        // 高饱和度颜色数组
        const colors: string[] = [
            '#FF3B30', '#FF9500', '#FFCC00', '#34C759',
            '#007AFF', '#AF52DE', '#FF2D55', '#00C7BE',
            '#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3'
        ];
        console.error('🎬 彩带动画循环开始');
        let frameCount = 0;
        // 使用 setInterval 实现帧循环（约 60fps）
        this.animationTimer = setInterval(() => {
            frameCount++;
            // 每60帧输出一次调试信息
            if (frameCount % 60 === 0) {
                console.error(`🎨 彩带动画运行中，帧数: ${frameCount}, 粒子数: ${this.confettiParticles.length}`);
            }
            // 清空画布
            this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
            // 绘制并更新每个粒子
            for (let i = 0; i < this.confettiParticles.length; i++) {
                const particle = this.confettiParticles[i];
                // 保存当前状态
                this.ctx.save();
                // 移动到粒子位置
                this.ctx.translate(particle.x + particle.width / 2, particle.y + particle.height / 2);
                // 应用旋转
                this.ctx.rotate(particle.rotation * Math.PI / 180);
                // 设置颜色
                this.ctx.fillStyle = particle.color;
                // 根据形状绘制
                if (particle.shape === 0) {
                    // 矩形彩带
                    this.ctx.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
                }
                else {
                    // 细长条彩带（更细更长）
                    this.ctx.fillRect(-particle.width / 4, -particle.height, particle.width / 2, particle.height * 2);
                }
                // 恢复状态
                this.ctx.restore();
                // 更新位置
                particle.y += particle.speed;
                particle.x += particle.drift + Math.sin(particle.y * particle.wobbleSpeed) * particle.wobble * 0.1;
                particle.rotation += particle.rotationSpeed;
                // 超出底部则重置到顶部（循环下落）
                if (particle.y > this.canvasHeight + 50) {
                    particle.y = -50;
                    particle.x = Math.random() * this.canvasWidth;
                    particle.color = colors[Math.floor(Math.random() * colors.length)];
                    particle.speed = 2 + Math.random() * 3;
                    particle.rotation = Math.random() * 360;
                    particle.rotationSpeed = (Math.random() - 0.5) * 10;
                    particle.drift = (Math.random() - 0.5) * 2;
                    particle.wobble = Math.random() * 30;
                    particle.wobbleSpeed = 0.02 + Math.random() * 0.03;
                    particle.width = 8 + Math.random() * 8;
                    particle.height = 4 + Math.random() * 4;
                }
                // 超出左右边界则重置
                if (particle.x < -50) {
                    particle.x = this.canvasWidth + 50;
                }
                else if (particle.x > this.canvasWidth + 50) {
                    particle.x = -50;
                }
            }
        }, 16); // 约 60fps
    }
    /**
     * Open platform URL using WebView page.
     */
    openPlatformUrl(url: string, platformName: string) {
        this.controller?.close();
        this.enableFlag = !this.enableFlag;
        router.pushUrl({
            url: 'pages/WebViewPage',
            params: {
                url: url,
                title: platformName + '优惠券'
            }
        });
    }
    /**
     * Handle "是" button click for coupon.
     */
    onCouponYes() {
        if (this.prizeData.redirectUrl && this.prizeData.platformName) {
            this.openPlatformUrl(this.prizeData.redirectUrl, this.prizeData.platformName);
        }
        else {
            this.controller?.close();
            this.enableFlag = !this.enableFlag;
        }
    }
    /**
     * Handle "否" button click for coupon.
     */
    onCouponNo() {
        this.controller?.close();
        this.enableFlag = !this.enableFlag;
    }
    /**
     * Handle "开心收下" button click for cash.
     */
    onCashConfirm() {
        this.controller?.close();
        this.enableFlag = !this.enableFlag;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(this.screenWidth);
            Stack.height(this.screenHeight);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 彩带特效 Canvas 层 - 放在最底层
            Canvas.create(this.ctx);
            // 彩带特效 Canvas 层 - 放在最底层
            Canvas.width(this.screenWidth);
            // 彩带特效 Canvas 层 - 放在最底层
            Canvas.height(this.screenHeight);
            // 彩带特效 Canvas 层 - 放在最底层
            Canvas.hitTestBehavior(HitTestMode.None);
            // 彩带特效 Canvas 层 - 放在最底层
            Canvas.onReady(() => {
                // 获取 Canvas 实际尺寸
                this.canvasWidth = this.ctx.width;
                this.canvasHeight = this.ctx.height;
                console.error(`📐 Canvas onReady 尺寸: ${this.canvasWidth} x ${this.canvasHeight}`);
                // 启动彩带动画
                this.startSimpleConfetti();
            });
        }, Canvas);
        // 彩带特效 Canvas 层 - 放在最底层
        Canvas.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 对话框内容 - 放在上层
            Column.create();
            // 对话框内容 - 放在上层
            Column.width('85%');
            // 对话框内容 - 放在上层
            Column.backgroundColor('#FFFFFF');
            // 对话框内容 - 放在上层
            Column.borderRadius(24);
            // 对话框内容 - 放在上层
            Column.shadow({
                radius: 25,
                color: '#40000000',
                offsetX: 0,
                offsetY: 8
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Title
            Text.create('恭喜中奖！');
            // Title
            Text.fontSize(28);
            // Title
            Text.fontWeight(FontWeight.Bold);
            // Title
            Text.fontColor('#FF6B00');
            // Title
            Text.margin({ top: 25, bottom: 20 });
        }, Text);
        // Title
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Prize icon
            Stack.create();
            // Prize icon
            Stack.margin({ bottom: 20 });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.prizeData.prizeType === PrizeType.COUPON) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(90);
                        Column.height(90);
                        Column.borderRadius(45);
                        Column.backgroundColor('#FFF5E6');
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🎫');
                        Text.fontSize(50);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.prizeData.displayName);
                        Text.fontSize(16);
                        Text.fontColor('#666666');
                        Text.margin({ top: 8 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(90);
                        Column.height(90);
                        Column.borderRadius(45);
                        Column.backgroundColor('#E6F7FF');
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('💰');
                        Text.fontSize(50);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.prizeData.displayName);
                        Text.fontSize(16);
                        Text.fontColor('#666666');
                        Text.margin({ top: 8 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        // Prize icon
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Message
            Text.create(this.prizeData.message);
            // Message
            Text.fontSize(18);
            // Message
            Text.fontColor('#333333');
            // Message
            Text.textAlign(TextAlign.Center);
            // Message
            Text.maxLines(3);
            // Message
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // Message
            Text.padding({ left: 25, right: 25 });
            // Message
            Text.margin({ bottom: 25 });
        }, Text);
        // Message
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // Buttons
            if (this.prizeData.prizeType === PrizeType.COUPON) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.justifyContent(FlexAlign.Center);
                        Row.margin({ bottom: 25 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('前往使用');
                        Button.width(110);
                        Button.height(45);
                        Button.fontSize(16);
                        Button.fontColor('#FFFFFF');
                        Button.backgroundColor('#FF6B00');
                        Button.borderRadius(22);
                        Button.onClick(() => {
                            this.onCouponYes();
                        });
                    }, Button);
                    Button.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                        Blank.width(35);
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('暂不需要');
                        Button.width(110);
                        Button.height(45);
                        Button.fontSize(16);
                        Button.fontColor('#FF6B00');
                        Button.backgroundColor('#FFFFFF');
                        Button.borderRadius(22);
                        Button.border({ width: 2, color: '#FF6B00' });
                        Button.onClick(() => {
                            this.onCouponNo();
                        });
                    }, Button);
                    Button.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('开心收下');
                        Button.width(160);
                        Button.height(50);
                        Button.fontSize(20);
                        Button.fontColor('#FFFFFF');
                        Button.backgroundColor('#FF6B00');
                        Button.borderRadius(25);
                        Button.onClick(() => {
                            this.onCashConfirm();
                        });
                        Button.margin({ bottom: 25 });
                    }, Button);
                    Button.pop();
                });
            }
        }, If);
        If.pop();
        // 对话框内容 - 放在上层
        Column.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
