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
     * count.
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
     * Prize angle.
     */
    static readonly ANGLE: number = 270;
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
    // ==================== 奖品概率权重配置 ====================
    // 概率设计原则：
    // 1. 消费券概率 > 低额现金概率（鼓励用户使用优惠券）
    // 2. 高额现金概率 > 低额现金概率（制造惊喜感）
    /**
     * Prize probability weights.
     * Total weight = 100
     *
     * 奖品配置（8个扇区）：
     * - 淘宝500元券: 15 (高概率消费券)
     * - 京东100元券: 15 (高概率消费券)
     * - 拼多多3元券: 12 (中等概率消费券)
     * - 100元现金: 8 (较低概率高额现金)
     * - 50元现金: 10 (中等概率现金)
     * - 20元现金: 12 (中等概率现金)
     * - 10元现金: 14 (较低概率低额现金)
     * - 5元现金: 14 (较低概率低额现金)
     *
     * 消费券总概率: 42%
     * 现金总概率: 58%
     * 高额现金(100元): 8%
     * 低额现金(5元+10元): 28%
     */
    static readonly PRIZE_WEIGHTS: number[] = [15, 15, 12, 8, 10, 12, 14, 14];
    /**
     * Platform URLs for coupons.
     */
    static readonly PLATFORM_URLS: Record<string, string> = {
        '淘宝': 'https://www.taobao.com',
        '京东': 'https://www.jd.com',
        '拼多多': 'https://www.pinduoduo.com'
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
