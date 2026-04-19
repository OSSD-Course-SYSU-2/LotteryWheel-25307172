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
 * Common constants for all features.
 */
export default class CommonConstants {
    /**
     * Transform angle.
     */
    static readonly TRANSFORM_ANGLE: number = -120;
    /**
     * 360 degrees.
     */
    static readonly CIRCLE: number = 360;
    /**
     * 180 degrees.
     */
    static readonly HALF_CIRCLE: number = 180;
    /**
     * count - 8 prize sectors.
     */
    static readonly COUNT: number = 8;
    /**
     * Small circle count.
     */
    static readonly SMALL_CIRCLE_COUNT: number = 12;
    /**
     * Image size.
     */
    static readonly IMAGE_SIZE: number = 35;
    /**
     * Prize angle - pointer points to 270 degrees (12 o'clock).
     */
    static readonly POINTER_ANGLE: number = 270;
    /**
     * duration.
     */
    static readonly DURATION: number = 4000;
    /**
     * One.
     */
    static readonly ONE: number = 1;
    /**
     * Two.
     */
    static readonly TWO: number = 2;
    /**
     * Three.
     */
    static readonly THREE: number = 3;
    /**
     * Four.
     */
    static readonly FOUR: number = 4;
    /**
     * Five.
     */
    static readonly FIVE: number = 5;
    /**
     * Six.
     */
    static readonly SIX: number = 6;
    /**
     * Seven.
     */
    static readonly SEVEN: number = 7;
    /**
     * Eight.
     */
    static readonly EIGHT: number = 8;
    /**
     * Flower point y ratios.
     */
    static readonly FLOWER_POINT_Y_RATIOS: number = 0.255;
    /**
     * Flower radius ratios.
     */
    static readonly FLOWER_RADIUS_RATIOS: number = 0.217;
    /**
     * Flower inner radius ratios.
     */
    static readonly FLOWER_INNER_RATIOS: number = 0.193;
    /**
     * Out circle ratios.
     */
    static readonly OUT_CIRCLE_RATIOS: number = 0.4;
    /**
     * Small circle ratios.
     */
    static readonly SMALL_CIRCLE_RATIOS: number = 0.378;
    /**
     * Small circle radius.
     */
    static readonly SMALL_CIRCLE_RADIUS: number = 4.1;
    /**
     * Inner circle ratios.
     */
    static readonly INNER_CIRCLE_RATIOS: number = 0.356;
    /**
     * Inner white circle ratios.
     */
    static readonly INNER_WHITE_CIRCLE_RATIOS: number = 0.339;
    /**
     * Inner arc ratios.
     */
    static readonly INNER_ARC_RATIOS: number = 0.336;
    /**
     * Image dx ratios.
     */
    static readonly IMAGE_DX_RATIOS: number = 0.114;
    /**
     * Image dy ratios.
     */
    static readonly IMAGE_DY_RATIOS: number = 0.052;
    /**
     * Arc text start angle.
     */
    static readonly ARC_START_ANGLE: number = 45;
    /**
     * Arc text end angle.
     */
    static readonly ARC_END_ANGLE: number = 15;
    /**
     * Text align.
     */
    static readonly TEXT_ALIGN: CanvasTextAlign = 'center';
    /**
     * Text base line.
     */
    static readonly TEXT_BASE_LINE: CanvasTextBaseline = 'middle';
    /**
     * Canvas font.
     */
    static readonly CANVAS_FONT: string = 'px sans-serif';
    // ==================== 奖项概率权重配置 ====================
    // 奖项顺序（消费券与现金交叉分布）：
    // 0. 淘宝500元券 (权重 26.67)
    // 1. 100元现金 (权重 0.2)
    // 2. 京东100元券 (权重 26.67)
    // 3. 50元现金 (权重 0.8)
    // 4. 拼多多3元券 (权重 26.67)
    // 5. 1元现金 (权重 10)
    // 6. 10元现金 (权重 3)
    // 7. 5元现金 (权重 6)
    // 总权重: 100
    // 消费券总权重: 80 (淘宝26.67 + 京东26.67 + 拼多多26.67)
    // 现金总权重: 20 (1元10 + 5元6 + 10元3 + 50元0.8 + 100元0.2)
    /**
     * Prize probability weights.
     * 消费券整体权重(80)远高于现金总权重(20)，确保用户更大概率抽到消费券。
     */
    static readonly PRIZE_WEIGHTS: number[] = [26.67, 0.2, 26.67, 0.8, 26.67, 10, 3, 6];
    /**
     * Platform URLs for coupons (mobile version).
     */
    static readonly PLATFORM_URLS: Record<string, string> = {
        '淘宝': 'https://m.taobao.com',
        '京东': 'https://m.jd.com',
        '拼多多': 'https://m.pinduoduo.com'
    };
}
/**
 * Enumerated Value.
 */
export enum EnumeratedValue {
    ONE = 1,
    TWO = 2,
    THREE = 3,
    FOUR = 4,
    FIVE = 5,
    SIX = 6,
    SEVEN = 7,
    EIGHT = 8
}
