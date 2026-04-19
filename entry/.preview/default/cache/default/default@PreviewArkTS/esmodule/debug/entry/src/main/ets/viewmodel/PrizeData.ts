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
 * Prize type enumeration.
 */
export enum PrizeType {
    COUPON = "coupon",
    CASH = "cash" // 现金奖励
}
/**
 * Prize data.
 */
export default class PrizeData {
    /**
     * The prize message.
     */
    message?: string;
    /**
     * Image src.
     */
    imageSrc?: string;
    /**
     * Prize type (coupon or cash).
     */
    prizeType: PrizeType = PrizeType.CASH;
    /**
     * Platform name for coupon (e.g., "淘宝", "京东", "拼多多").
     */
    platformName?: string;
    /**
     * Redirect URL for coupon.
     */
    redirectUrl?: string;
    /**
     * Cash amount (for cash prizes).
     */
    cashAmount?: number;
    /**
     * Prize display name on the wheel.
     */
    displayName?: string;
}
