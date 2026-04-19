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

import PrizeData, { PrizeType } from '../viewmodel/PrizeData';
import StyleConstants from '../common/constants/StyleConstants';
import CommonConstants from '../common/constants/CommonConstants';
import { router } from '@kit.ArkUI';

// 彩带粒子类 - 增强版
class ConfettiParticle {
  x: number = 0;           // x 位置
  y: number = 0;           // y 位置
  color: string = '#FF0000'; // 颜色
  speed: number = 5;       // 下落速度
  rotation: number = 0;    // 旋转角度
  rotationSpeed: number = 0; // 旋转速度
  drift: number = 0;       // 水平飘移速度
  wobble: number = 0;      // 摇摆幅度
  wobbleSpeed: number = 0; // 摇摆速度
  width: number = 10;      // 宽度
  height: number = 6;      // 高度
  shape: number = 0;       // 形状：0=矩形，1=细长条
}

@CustomDialog
export default struct PrizeDialog {
  @Link prizeData: PrizeData;
  @Link enableFlag: boolean;
  @StorageLink('screenWidth') screenWidth: number = 400;
  @StorageLink('screenHeight') screenHeight: number = 800;
  private controller?: CustomDialogController;
  private settings: RenderingContextSettings = new RenderingContextSettings(true);
  private ctx: CanvasRenderingContext2D = new CanvasRenderingContext2D(this.settings);
  private canvasWidth: number = 0;
  private canvasHeight: number = 0;
  private animationTimer: number = -1;
  private confettiParticles: ConfettiParticle[] = [];
  private hasStarted: boolean = false;
  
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
      '#FF3B30', // 红色
      '#FF9500', // 橙色
      '#FFCC00', // 黄色
      '#34C759', // 绿色
      '#007AFF', // 蓝色
      '#AF52DE', // 紫色
      '#FF2D55', // 粉红
      '#00C7BE', // 青色
      '#FF6B6B', // 浅红
      '#4ECDC4', // 薄荷绿
      '#FFE66D', // 金黄
      '#95E1D3'  // 薄荷青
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
        } else {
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
        } else if (particle.x > this.canvasWidth + 50) {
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
    } else {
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

  build() {
    Stack() {
      // 彩带特效 Canvas 层 - 放在最底层
      Canvas(this.ctx)
        .width(this.screenWidth)
        .height(this.screenHeight)
        .hitTestBehavior(HitTestMode.None)
        .onReady(() => {
          // 获取 Canvas 实际尺寸
          this.canvasWidth = this.ctx.width;
          this.canvasHeight = this.ctx.height;
          console.error(`📐 Canvas onReady 尺寸: ${this.canvasWidth} x ${this.canvasHeight}`);
          
          // 启动彩带动画
          this.startSimpleConfetti();
        })
      
      // 对话框内容 - 放在上层
      Column() {
        // Title
        Text('恭喜中奖！')
          .fontSize(28)
          .fontWeight(FontWeight.Bold)
          .fontColor('#FF6B00')
          .margin({ top: 25, bottom: 20 })
        
        // Prize icon
        Stack() {
          if (this.prizeData.prizeType === PrizeType.COUPON) {
            Column() {
              Text('🎫')
                .fontSize(50)
              Text(this.prizeData.displayName)
                .fontSize(16)
                .fontColor('#666666')
                .margin({ top: 8 })
            }
            .width(90)
            .height(90)
            .borderRadius(45)
            .backgroundColor('#FFF5E6')
            .justifyContent(FlexAlign.Center)
          } else {
            Column() {
              Text('💰')
                .fontSize(50)
              Text(this.prizeData.displayName)
                .fontSize(16)
                .fontColor('#666666')
                .margin({ top: 8 })
            }
            .width(90)
            .height(90)
            .borderRadius(45)
            .backgroundColor('#E6F7FF')
            .justifyContent(FlexAlign.Center)
          }
        }
        .margin({ bottom: 20 })
        
        // Message
        Text(this.prizeData.message)
          .fontSize(18)
          .fontColor('#333333')
          .textAlign(TextAlign.Center)
          .maxLines(3)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
          .padding({ left: 25, right: 25 })
          .margin({ bottom: 25 })
        
        // Buttons
        if (this.prizeData.prizeType === PrizeType.COUPON) {
          Row() {
            Button('前往使用')
              .width(110)
              .height(45)
              .fontSize(16)
              .fontColor('#FFFFFF')
              .backgroundColor('#FF6B00')
              .borderRadius(22)
              .onClick(() => {
                this.onCouponYes();
              })
            
            Blank().width(35)
            
            Button('暂不需要')
              .width(110)
              .height(45)
              .fontSize(16)
              .fontColor('#FF6B00')
              .backgroundColor('#FFFFFF')
              .borderRadius(22)
              .border({ width: 2, color: '#FF6B00' })
              .onClick(() => {
                this.onCouponNo();
              })
          }
          .width('100%')
          .justifyContent(FlexAlign.Center)
          .margin({ bottom: 25 })
        } else {
          Button('开心收下')
            .width(160)
            .height(50)
            .fontSize(20)
            .fontColor('#FFFFFF')
            .backgroundColor('#FF6B00')
            .borderRadius(25)
            .onClick(() => {
              this.onCashConfirm();
            })
            .margin({ bottom: 25 })
        }
      }
      .width('85%')
      .backgroundColor('#FFFFFF')
      .borderRadius(24)
      .shadow({
        radius: 25,
        color: '#40000000',
        offsetX: 0,
        offsetY: 8
      })
    }
    .width(this.screenWidth)
    .height(this.screenHeight)
  }
}
