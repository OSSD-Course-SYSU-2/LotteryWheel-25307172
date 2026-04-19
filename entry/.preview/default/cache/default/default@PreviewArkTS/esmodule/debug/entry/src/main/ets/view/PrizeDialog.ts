if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface PrizeDialog_Params {
    prizeData?: PrizeData;
    enableFlag?: boolean;
    showConfetti?: boolean;
    controller?: CustomDialogController;
}
import { PrizeType } from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/PrizeData";
import type PrizeData from "@bundle:com.example.canvascomponent/entry/ets/viewmodel/PrizeData";
import ConfettiEffect from "@bundle:com.example.canvascomponent/entry/ets/view/ConfettiEffect";
import type common from "@ohos:app.ability.common";
import type Want from "@ohos:app.ability.Want";
export default class PrizeDialog extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__prizeData = new SynchedPropertyObjectTwoWayPU(params.prizeData, this, "prizeData");
        this.__enableFlag = new SynchedPropertySimpleTwoWayPU(params.enableFlag, this, "enableFlag");
        this.__showConfetti = new ObservedPropertySimplePU(false, this, "showConfetti");
        this.controller = undefined;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: PrizeDialog_Params) {
        if (params.showConfetti !== undefined) {
            this.showConfetti = params.showConfetti;
        }
        if (params.controller !== undefined) {
            this.controller = params.controller;
        }
    }
    updateStateVars(params: PrizeDialog_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__prizeData.purgeDependencyOnElmtId(rmElmtId);
        this.__enableFlag.purgeDependencyOnElmtId(rmElmtId);
        this.__showConfetti.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__prizeData.aboutToBeDeleted();
        this.__enableFlag.aboutToBeDeleted();
        this.__showConfetti.aboutToBeDeleted();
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
    private __showConfetti: ObservedPropertySimplePU<boolean>;
    get showConfetti() {
        return this.__showConfetti.get();
    }
    set showConfetti(newValue: boolean) {
        this.__showConfetti.set(newValue);
    }
    private controller?: CustomDialogController;
    setController(ctr: CustomDialogController) {
        this.controller = ctr;
    }
    aboutToAppear() {
        // Trigger confetti effect when dialog appears
        this.showConfetti = true;
    }
    /**
     * Open platform URL in browser.
     */
    openPlatformUrl(url: string) {
        try {
            let context = getContext(this) as common.UIAbilityContext;
            let want: Want = {
                action: 'ohos.want.action.viewData',
                uri: url
            };
            context.startAbility(want);
        }
        catch (error) {
            console.error('Failed to open URL: ' + JSON.stringify(error));
        }
    }
    /**
     * Handle "Yes" button click for coupon.
     */
    onCouponYes() {
        if (this.prizeData.redirectUrl) {
            this.openPlatformUrl(this.prizeData.redirectUrl);
        }
        this.controller?.close();
        this.enableFlag = !this.enableFlag;
    }
    /**
     * Handle "No" button click for coupon.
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
            Column.create();
            Column.debugLine("entry/src/main/ets/view/PrizeDialog.ets(78:5)", "entry");
            Column.width('85%');
            Column.backgroundColor('#FFFFFF');
            Column.borderRadius(20);
            Column.shadow({
                radius: 20,
                color: '#33000000',
                offsetX: 0,
                offsetY: 5
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Confetti effect overlay
            Stack.create();
            Stack.debugLine("entry/src/main/ets/view/PrizeDialog.ets(80:7)", "entry");
            // Confetti effect overlay
            Stack.width('100%');
            // Confetti effect overlay
            Stack.height(200);
            // Confetti effect overlay
            Stack.position({ x: 0, y: -100 });
        }, Stack);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new ConfettiEffect(this, {
                        canvasWidth: 300,
                        canvasHeight: 200,
                        trigger: this.showConfetti
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/view/PrizeDialog.ets", line: 81, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            canvasWidth: 300,
                            canvasHeight: 200,
                            trigger: this.showConfetti
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        canvasWidth: 300,
                        canvasHeight: 200
                    });
                }
            }, { name: "ConfettiEffect" });
        }
        // Confetti effect overlay
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Title
            Text.create('恭喜中奖！');
            Text.debugLine("entry/src/main/ets/view/PrizeDialog.ets(92:7)", "entry");
            // Title
            Text.fontSize(24);
            // Title
            Text.fontWeight(FontWeight.Bold);
            // Title
            Text.fontColor('#FF6B00');
            // Title
            Text.margin({ top: 20, bottom: 15 });
        }, Text);
        // Title
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Prize icon - using emoji/text instead of image
            Stack.create();
            Stack.debugLine("entry/src/main/ets/view/PrizeDialog.ets(99:7)", "entry");
            // Prize icon - using emoji/text instead of image
            Stack.margin({ bottom: 15 });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.prizeData.prizeType === PrizeType.COUPON) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // Coupon icon
                        Column.create();
                        Column.debugLine("entry/src/main/ets/view/PrizeDialog.ets(102:11)", "entry");
                        // Coupon icon
                        Column.width(80);
                        // Coupon icon
                        Column.height(80);
                        // Coupon icon
                        Column.borderRadius(40);
                        // Coupon icon
                        Column.backgroundColor('#FFF5E6');
                        // Coupon icon
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('🎫');
                        Text.debugLine("entry/src/main/ets/view/PrizeDialog.ets(103:13)", "entry");
                        Text.fontSize(40);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.prizeData.displayName);
                        Text.debugLine("entry/src/main/ets/view/PrizeDialog.ets(105:13)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#666666');
                        Text.margin({ top: 5 });
                    }, Text);
                    Text.pop();
                    // Coupon icon
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // Cash icon
                        Column.create();
                        Column.debugLine("entry/src/main/ets/view/PrizeDialog.ets(117:11)", "entry");
                        // Cash icon
                        Column.width(80);
                        // Cash icon
                        Column.height(80);
                        // Cash icon
                        Column.borderRadius(40);
                        // Cash icon
                        Column.backgroundColor('#E6F7FF');
                        // Cash icon
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('💰');
                        Text.debugLine("entry/src/main/ets/view/PrizeDialog.ets(118:13)", "entry");
                        Text.fontSize(40);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.prizeData.displayName);
                        Text.debugLine("entry/src/main/ets/view/PrizeDialog.ets(120:13)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#666666');
                        Text.margin({ top: 5 });
                    }, Text);
                    Text.pop();
                    // Cash icon
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        // Prize icon - using emoji/text instead of image
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Message
            Text.create(this.prizeData.message);
            Text.debugLine("entry/src/main/ets/view/PrizeDialog.ets(135:7)", "entry");
            // Message
            Text.fontSize(16);
            // Message
            Text.fontColor('#333333');
            // Message
            Text.textAlign(TextAlign.Center);
            // Message
            Text.maxLines(3);
            // Message
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // Message
            Text.padding({ left: 20, right: 20 });
            // Message
            Text.margin({ bottom: 20 });
        }, Text);
        // Message
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // Different buttons based on prize type
            if (this.prizeData.prizeType === PrizeType.COUPON) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // Coupon: Show "是" and "否" buttons
                        Row.create();
                        Row.debugLine("entry/src/main/ets/view/PrizeDialog.ets(147:9)", "entry");
                        // Coupon: Show "是" and "否" buttons
                        Row.width('100%');
                        // Coupon: Show "是" and "否" buttons
                        Row.justifyContent(FlexAlign.Center);
                        // Coupon: Show "是" and "否" buttons
                        Row.margin({ bottom: 20 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('是');
                        Button.debugLine("entry/src/main/ets/view/PrizeDialog.ets(148:11)", "entry");
                        Button.width(100);
                        Button.height(40);
                        Button.fontSize(16);
                        Button.fontColor('#FFFFFF');
                        Button.backgroundColor('#FF6B00');
                        Button.borderRadius(20);
                        Button.onClick(() => {
                            this.onCouponYes();
                        });
                    }, Button);
                    Button.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                        Blank.debugLine("entry/src/main/ets/view/PrizeDialog.ets(159:11)", "entry");
                        Blank.width(30);
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('否');
                        Button.debugLine("entry/src/main/ets/view/PrizeDialog.ets(161:11)", "entry");
                        Button.width(100);
                        Button.height(40);
                        Button.fontSize(16);
                        Button.fontColor('#FF6B00');
                        Button.backgroundColor('#FFFFFF');
                        Button.borderRadius(20);
                        Button.border({ width: 1, color: '#FF6B00' });
                        Button.onClick(() => {
                            this.onCouponNo();
                        });
                    }, Button);
                    Button.pop();
                    // Coupon: Show "是" and "否" buttons
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // Cash: Show "开心收下" button
                        Button.createWithLabel('开心收下');
                        Button.debugLine("entry/src/main/ets/view/PrizeDialog.ets(178:9)", "entry");
                        // Cash: Show "开心收下" button
                        Button.width(150);
                        // Cash: Show "开心收下" button
                        Button.height(45);
                        // Cash: Show "开心收下" button
                        Button.fontSize(18);
                        // Cash: Show "开心收下" button
                        Button.fontColor('#FFFFFF');
                        // Cash: Show "开心收下" button
                        Button.backgroundColor('#FF6B00');
                        // Cash: Show "开心收下" button
                        Button.borderRadius(25);
                        // Cash: Show "开心收下" button
                        Button.onClick(() => {
                            this.onCashConfirm();
                        });
                        // Cash: Show "开心收下" button
                        Button.margin({ bottom: 20 });
                    }, Button);
                    // Cash: Show "开心收下" button
                    Button.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
