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

/**
 * Confetti particle for celebration effect.
 * 粒子属性：位置、速度、颜色、尺寸、旋转、透明度、形状
 */
class ConfettiParticle {
  x: number = 0;
  y: number = 0;
  vx: number = 0;
  vy: number = 0;
  color: string = '';
  width: number = 0;
  height: number = 0;
  rotation: number = 0;
  rotationSpeed: number = 0;
  opacity: number = 1;
  shape: number = 0; // 0: 细长矩形, 1: 小三角形
}

/**
 * Confetti celebration effect component using Canvas.
 * 彩带庆祝特效组件
 * 
 * 特性：
 * - 高饱和度色彩（红、橙、黄、绿、蓝、紫）
 * - 粒子尺寸：宽度8-20px，高度4-10px
 * - 重力下落 + 水平飘移
 * - 旋转效果 + 透明度变化
 * - 持续2.5秒
 */
@Component
export default struct ConfettiEffect {
  private settings: RenderingContextSettings = new RenderingContextSettings(true);
  private canvasContext: CanvasRenderingContext2D = new CanvasRenderingContext2D(this.settings);
  @Prop canvasWidth: number = 400;
  @Prop canvasHeight: number = 800;
  @State @Watch('onTriggerChange') trigger: boolean = false;
  
  private particles: ConfettiParticle[] = [];
  private isAnimating: boolean = false;
  private animationStartTime: number = 0;
  private readonly ANIMATION_DURATION: number = 2500; // 2.5秒
  
  // 高饱和度颜色数组
  private readonly CONFETTI_COLORS: string[] = [
    '#FF3B30',  // 红色
    '#FF9500',  // 橙色
    '#FFCC00',  // 黄色
    '#34C759',  // 绿色
    '#007AFF',  // 蓝色
    '#AF52DE',  // 紫色
    '#FF2D55',  // 粉红
    '#00C7BE',  // 青色
  ];

  aboutToDisappear() {
    this.stopAnimation();
  }

  onTriggerChange() {
    if (this.trigger && !this.isAnimating) {
      this.startConfetti();
    }
  }

  /**
   * Start confetti animation.
   * 开始彩带动画
   */
  startConfetti() {
    this.isAnimating = true;
    this.animationStartTime = Date.now();
    this.particles = [];
    
    // 创建150个粒子，确保效果明显
    const particleCount = 150;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push(this.createParticle());
    }
    
    this.animate();
  }

  /**
   * Create a single confetti particle.
   * 创建单个粒子
   */
  createParticle(): ConfettiParticle {
    const particle: ConfettiParticle = new ConfettiParticle();
    
    // 初始位置：屏幕顶部区域（x随机，y在-50到100之间）
    particle.x = Math.random() * this.canvasWidth;
    particle.y = -50 + Math.random() * 150;
    
    // 初始速度
    particle.vx = (Math.random() - 0.5) * 3; // 水平飘移
    particle.vy = 1 + Math.random() * 2; // 初始下落速度
    
    // 随机选择高饱和度颜色
    particle.color = this.CONFETTI_COLORS[Math.floor(Math.random() * this.CONFETTI_COLORS.length)];
    
    // 粒子尺寸：宽度8-20px，高度4-10px
    particle.width = 8 + Math.random() * 12;
    particle.height = 4 + Math.random() * 6;
    
    // 旋转
    particle.rotation = Math.random() * 360;
    particle.rotationSpeed = (Math.random() - 0.5) * 15;
    
    // 透明度：0.8-1.0
    particle.opacity = 0.8 + Math.random() * 0.2;
    
    // 形状：0=细长矩形，1=小三角形
    particle.shape = Math.floor(Math.random() * 2);
    
    return particle;
  }

  /**
   * Reset particle to top of screen.
   * 重置粒子到屏幕顶部
   */
  resetParticle(particle: ConfettiParticle): void {
    particle.x = Math.random() * this.canvasWidth;
    particle.y = -50 + Math.random() * 50;
    particle.vx = (Math.random() - 0.5) * 3;
    particle.vy = 1 + Math.random() * 2;
    particle.color = this.CONFETTI_COLORS[Math.floor(Math.random() * this.CONFETTI_COLORS.length)];
    particle.opacity = 0.8 + Math.random() * 0.2;
  }

  /**
   * Animation loop.
   * 动画循环
   */
  animate() {
    if (!this.isAnimating) {
      return;
    }
    
    const elapsed = Date.now() - this.animationStartTime;
    
    // 清空画布
    this.canvasContext.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
    
    // 更新并绘制所有粒子
    for (let particle of this.particles) {
      // 应用重力（每帧速度增量0.1-0.3）
      particle.vy += 0.15 + Math.random() * 0.1;
      
      // 水平方向随机飘移
      particle.vx += (Math.random() - 0.5) * 0.5;
      particle.vx *= 0.98; // 阻尼
      
      // 更新位置
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.rotation += particle.rotationSpeed;
      
      // 超出屏幕底部后重置回顶部（直到时间结束）
      if (particle.y > this.canvasHeight + 50) {
        if (elapsed < this.ANIMATION_DURATION - 500) {
          this.resetParticle(particle);
        } else {
          particle.opacity -= 0.1;
        }
      }
      
      // 最后0.5秒淡出
      if (elapsed > this.ANIMATION_DURATION - 500) {
        particle.opacity -= 0.02;
      }
      
      // 绘制粒子
      if (particle.opacity > 0) {
        this.drawParticle(particle);
      }
    }
    
    // 继续动画直到时间结束
    if (elapsed < this.ANIMATION_DURATION) {
      setTimeout(() => {
        this.animate();
      }, 16); // ~60fps
    } else {
      this.stopAnimation();
    }
  }

  /**
   * Draw a single particle.
   * 绘制单个粒子
   */
  drawParticle(particle: ConfettiParticle) {
    this.canvasContext.save();
    this.canvasContext.globalAlpha = Math.max(0, Math.min(1, particle.opacity));
    this.canvasContext.translate(particle.x, particle.y);
    this.canvasContext.rotate(particle.rotation * Math.PI / 180);
    this.canvasContext.fillStyle = particle.color;
    
    if (particle.shape === 0) {
      // 细长矩形
      this.canvasContext.fillRect(
        -particle.width / 2,
        -particle.height / 2,
        particle.width,
        particle.height
      );
    } else {
      // 小三角形
      this.canvasContext.beginPath();
      this.canvasContext.moveTo(0, -particle.height);
      this.canvasContext.lineTo(particle.width / 2, particle.height);
      this.canvasContext.lineTo(-particle.width / 2, particle.height);
      this.canvasContext.closePath();
      this.canvasContext.fill();
    }
    
    this.canvasContext.restore();
  }

  /**
   * Stop animation.
   * 停止动画
   */
  stopAnimation() {
    this.isAnimating = false;
    this.particles = [];
  }

  build() {
    Canvas(this.canvasContext)
      .width(this.canvasWidth)
      .height(this.canvasHeight)
      .onReady(() => {
        // Canvas准备就绪
      })
  }
}
