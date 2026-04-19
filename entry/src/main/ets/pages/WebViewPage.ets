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

import { webview } from '@kit.ArkWeb';
import { router } from '@kit.ArkUI';
import CommonConstants from '../common/constants/CommonConstants';

/**
 * WebView page for opening platform URLs.
 * Used for coupon redemption - opens Taobao, JD, PDD mobile sites.
 */
@Entry
@Component
struct WebViewPage {
  @State url: string = '';
  @State title: string = '';
  @State isLoading: boolean = true;
  @State loadProgress: number = 0;
  private webController: webview.WebviewController = new webview.WebviewController();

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

  build() {
    Column() {
      // Header with back button and title
      Row() {
        // Back button
        Button() {
          Row() {
            Text('←')
              .fontSize(24)
              .fontColor('#FFFFFF')
          }
        }
        .width(50)
        .height(50)
        .backgroundColor(Color.Transparent)
        .onClick(() => {
          router.back();
        })
        
        // Title
        Text(this.title || '优惠券')
          .fontSize(18)
          .fontColor('#FFFFFF')
          .fontWeight(FontWeight.Bold)
          .layoutWeight(1)
          .textAlign(TextAlign.Center)
        
        // Placeholder for symmetry
        Blank()
          .width(50)
      }
      .width('100%')
      .height(56)
      .backgroundColor('#FF6B00')
      .padding({ left: 10, right: 10 })
      
      // Loading progress bar
      if (this.isLoading) {
        Progress({ value: this.loadProgress, total: 100, type: ProgressType.Linear })
          .width('100%')
          .height(4)
          .color('#FFD700')
      }
      
      // WebView
      Web({ src: this.url, controller: this.webController })
        .width('100%')
        .layoutWeight(1)
        .domStorageAccess(true)
        .javaScriptAccess(true)
        .onlineImageAccess(true)
        .fileAccess(true)
        .mixedMode(MixedMode.All)
        .cacheMode(CacheMode.Default)
        .userAgent('Mozilla/5.0 (Linux; Android 12; HarmonyOS) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.5735.196 Safari/537.36')
        .onPageBegin((event) => {
          this.isLoading = true;
          this.loadProgress = 0;
        })
        .onPageEnd((event) => {
          this.isLoading = false;
          this.loadProgress = 100;
        })
        .onProgressChange((event) => {
          if (event) {
            this.loadProgress = event.newProgress;
          }
        })
        .onErrorReceive((event) => {
          console.error('WebView error: ' + JSON.stringify(event));
        })
        .onHttpErrorReceive((event) => {
          console.error('WebView HTTP error: ' + JSON.stringify(event));
        })
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#FFFFFF')
  }
}
