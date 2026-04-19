if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface CanvasPage_Params {
    settings?: RenderingContextSettings;
    canvasContext?: CanvasRenderingContext2D;
    drawModel?: DrawModel;
    screenWidth?: number;
    screenHeight?: number;
    rotateDegree?: number;
    enableFlag?: boolean;
    prizeData?: PrizeData;
    isSpinning?: boolean;
    dialogController?: CustomDialogController;
}
import window from "@ohos:window";
import Logger from "@bundle:com.example.canvascomponent/entry/ets/common/utils/Logger";
import DrawModel from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/DrawModel";
import PrizeDialog from "@bundle:com.example.canvascomponent/entry/ets/view/PrizeDialog";
import PrizeData from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/PrizeData";
import StyleConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/StyleConstants";
import CommonConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/CommonConstants";
import type { Context } from "@ohos:abilityAccessCtrl";
// Get context.
const uiContext: UIContext | undefined = AppStorage.get('uiContext');
let context: Context = uiContext!.getHostContext()!;
class CanvasPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.settings = new RenderingContextSettings(true);
        this.canvasContext = new CanvasRenderingContext2D(this.settings);
        this.__drawModel = new ObservedPropertyObjectPU(new DrawModel(), this, "drawModel");
        this.__screenWidth = new ObservedPropertySimplePU(0, this, "screenWidth");
        this.__screenHeight = new ObservedPropertySimplePU(0, this, "screenHeight");
        this.__rotateDegree = new ObservedPropertySimplePU(0, this, "rotateDegree");
        this.__enableFlag = new ObservedPropertySimplePU(true, this, "enableFlag");
        this.__prizeData = new ObservedPropertyObjectPU(new PrizeData(), this, "prizeData");
        this.__isSpinning = new ObservedPropertySimplePU(false, this, "isSpinning");
        this.dialogController = new CustomDialogController({
            builder: () => {
                let jsDialog = new PrizeDialog(this, {
                    prizeData: this.__prizeData,
                    enableFlag: this.__enableFlag
                }, undefined, -1, () => { }, { page: "entry/src/main/ets/pages/CanvasPage.ets", line: 43, col: 14 });
                jsDialog.setController(this.dialogController);
                ViewPU.create(jsDialog);
                let paramsLambda = () => {
                    return {
                        prizeData: this.__prizeData,
                        enableFlag: this.__enableFlag
                    };
                };
                jsDialog.paramsGenerator_ = paramsLambda;
            },
            autoCancel: false,
            alignment: DialogAlignment.Center,
            backgroundColor: Color.Transparent,
            cornerRadius: 0,
            customStyle: true,
            cancel: () => {
                this.enableFlag = !this.enableFlag;
            }
        }, this);
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: CanvasPage_Params) {
        if (params.settings !== undefined) {
            this.settings = params.settings;
        }
        if (params.canvasContext !== undefined) {
            this.canvasContext = params.canvasContext;
        }
        if (params.drawModel !== undefined) {
            this.drawModel = params.drawModel;
        }
        if (params.screenWidth !== undefined) {
            this.screenWidth = params.screenWidth;
        }
        if (params.screenHeight !== undefined) {
            this.screenHeight = params.screenHeight;
        }
        if (params.rotateDegree !== undefined) {
            this.rotateDegree = params.rotateDegree;
        }
        if (params.enableFlag !== undefined) {
            this.enableFlag = params.enableFlag;
        }
        if (params.prizeData !== undefined) {
            this.prizeData = params.prizeData;
        }
        if (params.isSpinning !== undefined) {
            this.isSpinning = params.isSpinning;
        }
        if (params.dialogController !== undefined) {
            this.dialogController = params.dialogController;
        }
    }
    updateStateVars(params: CanvasPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__drawModel.purgeDependencyOnElmtId(rmElmtId);
        this.__screenWidth.purgeDependencyOnElmtId(rmElmtId);
        this.__screenHeight.purgeDependencyOnElmtId(rmElmtId);
        this.__rotateDegree.purgeDependencyOnElmtId(rmElmtId);
        this.__enableFlag.purgeDependencyOnElmtId(rmElmtId);
        this.__prizeData.purgeDependencyOnElmtId(rmElmtId);
        this.__isSpinning.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__drawModel.aboutToBeDeleted();
        this.__screenWidth.aboutToBeDeleted();
        this.__screenHeight.aboutToBeDeleted();
        this.__rotateDegree.aboutToBeDeleted();
        this.__enableFlag.aboutToBeDeleted();
        this.__prizeData.aboutToBeDeleted();
        this.__isSpinning.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private settings: RenderingContextSettings;
    private canvasContext: CanvasRenderingContext2D;
    private __drawModel: ObservedPropertyObjectPU<DrawModel>;
    get drawModel() {
        return this.__drawModel.get();
    }
    set drawModel(newValue: DrawModel) {
        this.__drawModel.set(newValue);
    }
    private __screenWidth: ObservedPropertySimplePU<number>;
    get screenWidth() {
        return this.__screenWidth.get();
    }
    set screenWidth(newValue: number) {
        this.__screenWidth.set(newValue);
    }
    private __screenHeight: ObservedPropertySimplePU<number>;
    get screenHeight() {
        return this.__screenHeight.get();
    }
    set screenHeight(newValue: number) {
        this.__screenHeight.set(newValue);
    }
    private __rotateDegree: ObservedPropertySimplePU<number>;
    get rotateDegree() {
        return this.__rotateDegree.get();
    }
    set rotateDegree(newValue: number) {
        this.__rotateDegree.set(newValue);
    }
    private __enableFlag: ObservedPropertySimplePU<boolean>;
    get enableFlag() {
        return this.__enableFlag.get();
    }
    set enableFlag(newValue: boolean) {
        this.__enableFlag.set(newValue);
    }
    private __prizeData: ObservedPropertyObjectPU<PrizeData>;
    get prizeData() {
        return this.__prizeData.get();
    }
    set prizeData(newValue: PrizeData) {
        this.__prizeData.set(newValue);
    }
    private __isSpinning: ObservedPropertySimplePU<boolean>;
    get isSpinning() {
        return this.__isSpinning.get();
    }
    set isSpinning(newValue: boolean) {
        this.__isSpinning.set(newValue);
    }
    private dialogController: CustomDialogController;
    aboutToAppear() {
        // Obtains the width and height of the screen, excluding the height of the navigation view.
        window.getLastWindow(context)
            .then((windowClass: window.Window) => {
            windowClass.setWindowLayoutFullScreen(true);
            let windowProperties = windowClass.getWindowProperties();
            this.screenWidth = this.getUIContext().px2vp(windowProperties.windowRect.width);
            this.screenHeight = this.getUIContext().px2vp(windowProperties.windowRect.height);
            // 存储屏幕尺寸到 AppStorage，供 PrizeDialog 使用
            AppStorage.setOrCreate('screenWidth', this.screenWidth);
            AppStorage.setOrCreate('screenHeight', this.screenHeight);
        })
            .catch((error: Error) => {
            Logger.error('Failed to obtain the window size. Cause: ' + JSON.stringify(error));
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.width(StyleConstants.FULL_PERCENT);
            Stack.height(StyleConstants.FULL_PERCENT);
            Stack.backgroundImage({ "id": 16777245, "type": 20000, params: [], "bundleName": "com.example.canvascomponent", "moduleName": "entry" }, ImageRepeat.NoRepeat);
            Stack.backgroundImageSize({
                width: StyleConstants.FULL_PERCENT,
                height: StyleConstants.BACKGROUND_IMAGE_SIZE
            });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Canvas.create(this.canvasContext);
            Canvas.width(StyleConstants.FULL_PERCENT);
            Canvas.height(StyleConstants.FULL_PERCENT);
            Canvas.onReady(() => {
                this.drawModel.draw(this.canvasContext, this.screenWidth, this.screenHeight);
            });
            Canvas.rotate({
                x: 0,
                y: 0,
                z: 1,
                angle: this.rotateDegree,
                centerX: this.screenWidth / CommonConstants.TWO,
                centerY: this.screenHeight / CommonConstants.TWO
            });
        }, Canvas);
        Canvas.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777247, "type": 20000, params: [], "bundleName": "com.example.canvascomponent", "moduleName": "entry" });
            Image.width(StyleConstants.CENTER_IMAGE_WIDTH);
            Image.height(StyleConstants.CENTER_IMAGE_HEIGHT);
            Image.enabled(this.enableFlag && !this.isSpinning);
            Image.onClick(() => {
                if (!this.isSpinning) {
                    this.enableFlag = !this.enableFlag;
                    this.startAnimator();
                }
            });
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Title text
            Text.create('幸运大转盘');
            // Title text
            Text.fontSize(28);
            // Title text
            Text.fontColor('#FFFFFF');
            // Title text
            Text.fontWeight(FontWeight.Bold);
            // Title text
            Text.textShadow({
                radius: 4,
                color: '#80000000',
                offsetX: 2,
                offsetY: 2
            });
            // Title text
            Text.position({ x: this.screenWidth / 2, y: 50 });
            // Title text
            Text.translate({ x: '-50%' });
        }, Text);
        // Title text
        Text.pop();
        Stack.pop();
    }
    /**
     * Start animator.
     * Implements "先定奖、后转盘" logic:
     * 1. First determine the prize using weighted random
     * 2. Then calculate the rotation angle to stop at that prize
     */
    startAnimator() {
        this.isSpinning = true;
        // Step 1: Determine the prize first (weighted random)
        let targetIndex = this.drawModel.getWeightedRandomIndex();
        // Step 2: Calculate the rotation angle to stop at the target prize
        let targetAngle = this.drawModel.calculateRotationAngle(targetIndex);
        // Step 3: Get prize information
        this.prizeData = this.drawModel.getPrizeData(targetIndex + 1);
        // 调试日志：输出目标奖项索引和最终角度
        Logger.info(`[CanvasPage] 抽奖结果: targetIndex=${targetIndex}, targetAngle=${targetAngle}°, prizeName=${this.prizeData.displayName}`);
        // Step 4: Animate the wheel
        this.getUIContext().animateTo({
            duration: CommonConstants.DURATION,
            curve: Curve.EaseOut,
            delay: 0,
            iterations: 1,
            playMode: PlayMode.Normal,
            onFinish: () => {
                // Set final position
                this.rotateDegree = targetAngle;
                this.isSpinning = false;
                // Display prize information pop-up window.
                this.dialogController.open();
            }
        }, () => {
            // Spin 5 full circles plus the target position for dramatic effect
            this.rotateDegree = CommonConstants.CIRCLE * CommonConstants.FIVE + targetAngle;
        });
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "CanvasPage";
    }
}
registerNamedRoute(() => new CanvasPage(undefined, {}), "", { bundleName: "com.example.canvascomponent", moduleName: "entry", pagePath: "pages/CanvasPage", pageFullPath: "entry/src/main/ets/pages/CanvasPage", integratedHsp: "false", moduleType: "followWithHap" });
