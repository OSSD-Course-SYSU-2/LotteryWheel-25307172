if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WebViewPage_Params {
    url?: string;
    title?: string;
    isLoading?: boolean;
    loadProgress?: number;
    webController?: webview.WebviewController;
}
import webview from "@ohos:web.webview";
import router from "@ohos:router";
class WebViewPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__url = new ObservedPropertySimplePU('', this, "url");
        this.__title = new ObservedPropertySimplePU('', this, "title");
        this.__isLoading = new ObservedPropertySimplePU(true, this, "isLoading");
        this.__loadProgress = new ObservedPropertySimplePU(0, this, "loadProgress");
        this.webController = new webview.WebviewController();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: WebViewPage_Params) {
        if (params.url !== undefined) {
            this.url = params.url;
        }
        if (params.title !== undefined) {
            this.title = params.title;
        }
        if (params.isLoading !== undefined) {
            this.isLoading = params.isLoading;
        }
        if (params.loadProgress !== undefined) {
            this.loadProgress = params.loadProgress;
        }
        if (params.webController !== undefined) {
            this.webController = params.webController;
        }
    }
    updateStateVars(params: WebViewPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__url.purgeDependencyOnElmtId(rmElmtId);
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__isLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__loadProgress.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__url.aboutToBeDeleted();
        this.__title.aboutToBeDeleted();
        this.__isLoading.aboutToBeDeleted();
        this.__loadProgress.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __url: ObservedPropertySimplePU<string>;
    get url() {
        return this.__url.get();
    }
    set url(newValue: string) {
        this.__url.set(newValue);
    }
    private __title: ObservedPropertySimplePU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    private __isLoading: ObservedPropertySimplePU<boolean>;
    get isLoading() {
        return this.__isLoading.get();
    }
    set isLoading(newValue: boolean) {
        this.__isLoading.set(newValue);
    }
    private __loadProgress: ObservedPropertySimplePU<number>;
    get loadProgress() {
        return this.__loadProgress.get();
    }
    set loadProgress(newValue: number) {
        this.__loadProgress.set(newValue);
    }
    private webController: webview.WebviewController;
    aboutToAppear() {
        // Get URL and title from router params
        let params = router.getParams() as Record<string, string>;
        if (params && params['url']) {
            this.url = params['url'];
        }
        if (params && params['title']) {
            this.title = params['title'];
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#FFFFFF');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Header with back button and title
            Row.create();
            // Header with back button and title
            Row.width('100%');
            // Header with back button and title
            Row.height(56);
            // Header with back button and title
            Row.backgroundColor('#FF6B00');
            // Header with back button and title
            Row.padding({ left: 10, right: 10 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Back button
            Button.createWithChild();
            // Back button
            Button.width(50);
            // Back button
            Button.height(50);
            // Back button
            Button.backgroundColor(Color.Transparent);
            // Back button
            Button.onClick(() => {
                router.back();
            });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('←');
            Text.fontSize(24);
            Text.fontColor('#FFFFFF');
        }, Text);
        Text.pop();
        Row.pop();
        // Back button
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Title
            Text.create(this.title || '优惠券');
            // Title
            Text.fontSize(18);
            // Title
            Text.fontColor('#FFFFFF');
            // Title
            Text.fontWeight(FontWeight.Bold);
            // Title
            Text.layoutWeight(1);
            // Title
            Text.textAlign(TextAlign.Center);
        }, Text);
        // Title
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // Placeholder for symmetry
            Blank.create();
            // Placeholder for symmetry
            Blank.width(50);
        }, Blank);
        // Placeholder for symmetry
        Blank.pop();
        // Header with back button and title
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // Loading progress bar
            if (this.isLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Progress.create({ value: this.loadProgress, total: 100, type: ProgressType.Linear });
                        Progress.width('100%');
                        Progress.height(4);
                        Progress.color('#FFD700');
                    }, Progress);
                });
            }
            // WebView
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // WebView
            Web.create({ src: this.url, controller: this.webController });
            // WebView
            Web.width('100%');
            // WebView
            Web.layoutWeight(1);
            // WebView
            Web.domStorageAccess(true);
            // WebView
            Web.javaScriptAccess(true);
            // WebView
            Web.onlineImageAccess(true);
            // WebView
            Web.fileAccess(true);
            // WebView
            Web.mixedMode(MixedMode.All);
            // WebView
            Web.cacheMode(CacheMode.Default);
            // WebView
            Web.userAgent('Mozilla/5.0 (Linux; Android 12; HarmonyOS) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.5735.196 Safari/537.36');
            // WebView
            Web.onPageBegin((event) => {
                this.isLoading = true;
                this.loadProgress = 0;
            });
            // WebView
            Web.onPageEnd((event) => {
                this.isLoading = false;
                this.loadProgress = 100;
            });
            // WebView
            Web.onProgressChange((event) => {
                if (event) {
                    this.loadProgress = event.newProgress;
                }
            });
            // WebView
            Web.onErrorReceive((event) => {
                console.error('WebView error: ' + JSON.stringify(event));
            });
            // WebView
            Web.onHttpErrorReceive((event) => {
                console.error('WebView HTTP error: ' + JSON.stringify(event));
            });
        }, Web);
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "WebViewPage";
    }
}
registerNamedRoute(() => new WebViewPage(undefined, {}), "", { bundleName: "com.example.canvascomponent", moduleName: "entry", pagePath: "pages/WebViewPage", pageFullPath: "entry/src/main/ets/pages/WebViewPage", integratedHsp: "false", moduleType: "followWithHap" });
