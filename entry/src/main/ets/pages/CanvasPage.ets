/*
 * Copyright (c) 2023 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { window } from '@kit.ArkUI';
import { mediaquery } from '@kit.ArkUI';
import Logger from '../common/utils/Logger';
import DrawModel from '../viewmodel/DrawModel';
import PrizeDialog from '../view/PrizeDialog';
import PrizeData from '../viewmodel/PrizeData';
import StyleConstants from '../common/constants/StyleConstants';
import CommonConstants from '../common/constants/CommonConstants';
import { Context } from '@kit.AbilityKit';

// Get context.
const uiContext: UIContext | undefined = AppStorage.get('uiContext');
let context: Context = uiContext!.getHostContext()!;

@Entry
@Component
struct CanvasPage {
  private settings: RenderingContextSettings = new RenderingContextSettings(true);
  private canvasContext: CanvasRenderingContext2D = new CanvasRenderingContext2D(this.settings);
  @State drawModel: DrawModel = new DrawModel();
  @State screenWidth: number = 0;
  @State screenHeight: number = 0;
  @State rotateDegree: number = 0;
  @State enableFlag: boolean = true;
  @State prizeData: PrizeData = new PrizeData();
  @State isSpinning: boolean = false;
  @State currentBreakpoint: string = 'md';
  private smListener: mediaquery.MediaQueryListener | null = null;
  private mdListener: mediaquery.MediaQueryListener | null = null;
  private lgListener: mediaquery.MediaQueryListener | null = null;

  dialogController: CustomDialogController = new CustomDialogController({
    builder: PrizeDialog({
      prizeData: $prizeData,
      enableFlag: $enableFlag
    }),
    autoCancel: false,
    alignment: DialogAlignment.Center,
    backgroundColor: Color.Transparent,
    cornerRadius: 0,
    customStyle: true,
    cancel: () => {
      this.enableFlag = !this.enableFlag;
    }
  });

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
      })
    // 同步 currentBreakpoint 到 AppStorage
    AppStorage.setOrCreate('currentBreakpoint', this.currentBreakpoint);
    // 注册 mediaquery 监听器
    this.smListener = mediaquery.matchMediaSync('(320vp<=width)<600vp');
    this.smListener.on('change', (result: mediaquery.MediaQueryResult) => {
      if (result.matches) {
        this.getUIContext().animateTo({ duration: 300, curve: Curve.EaseInOut }, () => {
          this.currentBreakpoint = 'sm';
        });
        AppStorage.setOrCreate('currentBreakpoint', 'sm');
      }
    });
    this.mdListener = mediaquery.matchMediaSync('(600vp<=width)<840vp');
    this.mdListener.on('change', (result: mediaquery.MediaQueryResult) => {
      if (result.matches) {
        this.getUIContext().animateTo({ duration: 300, curve: Curve.EaseInOut }, () => {
          this.currentBreakpoint = 'md';
        });
        AppStorage.setOrCreate('currentBreakpoint', 'md');
      }
    });
    this.lgListener = mediaquery.matchMediaSync('(840vp<=width)');
    this.lgListener.on('change', (result: mediaquery.MediaQueryResult) => {
      if (result.matches) {
        this.getUIContext().animateTo({ duration: 300, curve: Curve.EaseInOut }, () => {
          this.currentBreakpoint = 'lg';
        });
        AppStorage.setOrCreate('currentBreakpoint', 'lg');
      }
    });
  }

  aboutToDisappear() {
    if (this.smListener) {
      this.smListener.off('change');
    }
    if (this.mdListener) {
      this.mdListener.off('change');
    }
    if (this.lgListener) {
      this.lgListener.off('change');
    }
  }

  build() {
    Stack({ alignContent: Alignment.Center }) {
      Canvas(this.canvasContext)
        .width(StyleConstants.FULL_PERCENT)
        .height(StyleConstants.FULL_PERCENT)
        .onReady(() => {
          this.drawModel.draw(this.canvasContext, this.screenWidth, this.screenHeight);
        })
        .rotate({
          x: 0,
          y: 0,
          z: 1,
          angle: this.rotateDegree,
          centerX: this.screenWidth / CommonConstants.TWO,
          centerY: this.screenHeight / CommonConstants.TWO
        })

      Image($r('app.media.ic_center'))
        .width(StyleConstants.CENTER_IMAGE_WIDTH)
        .height(StyleConstants.CENTER_IMAGE_HEIGHT)
        .enabled(this.enableFlag && !this.isSpinning)
        .onClick(() => {
          if (!this.isSpinning) {
            this.enableFlag = !this.enableFlag;
            this.startAnimator();
          }
        })

      // Title text
      Text('幸运大转盘')
        .fontSize(28)
        .fontColor('#FFFFFF')
        .fontWeight(FontWeight.Bold)
        .textShadow({
          radius: 4,
          color: '#80000000',
          offsetX: 2,
          offsetY: 2
        })
        .position({ x: this.screenWidth / 2, y: 50 })
        .translate({ x: '-50%' })
    }
    .width(StyleConstants.FULL_PERCENT)
    .height(StyleConstants.FULL_PERCENT)
    .backgroundImage($r('app.media.ic_background'), ImageRepeat.NoRepeat)
    .backgroundImageSize({
      width: StyleConstants.FULL_PERCENT,
      height: StyleConstants.BACKGROUND_IMAGE_SIZE
    })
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
    })
  }
}
