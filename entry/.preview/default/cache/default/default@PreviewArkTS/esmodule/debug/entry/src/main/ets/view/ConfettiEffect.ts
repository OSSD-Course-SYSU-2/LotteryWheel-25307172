if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ConfettiEffect_Params {
    settings?: RenderingContextSettings;
    canvasContext?: CanvasRenderingContext2D;
    canvasWidth?: number;
    canvasHeight?: number;
    trigger?: boolean;
    particles?: ConfettiParticle[];
    isAnimating?: boolean;
}
import ColorConstants from "@bundle:com.example.canvascomponent/entry/ets/common/constants/ColorConstants";
/**
 * Confetti particle for celebration effect.
 */
class ConfettiParticle {
    x: number = 0;
    y: number = 0;
    vx: number = 0;
    vy: number = 0;
    color: string = '';
    size: number = 0;
    rotation: number = 0;
    rotationSpeed: number = 0;
    opacity: number = 1;
    shape: number = 0; // 0: rectangle, 1: circle
}
export default class ConfettiEffect extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.settings = new RenderingContextSettings(true);
        this.canvasContext = new CanvasRenderingContext2D(this.settings);
        this.__canvasWidth = new SynchedPropertySimpleOneWayPU(params.canvasWidth, this, "canvasWidth");
        this.__canvasHeight = new SynchedPropertySimpleOneWayPU(params.canvasHeight, this, "canvasHeight");
        this.__trigger = new ObservedPropertySimplePU(false, this, "trigger");
        this.particles = [];
        this.isAnimating = false;
        this.setInitiallyProvidedValue(params);
        this.declareWatch("trigger", this.onTriggerChange);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ConfettiEffect_Params) {
        if (params.settings !== undefined) {
            this.settings = params.settings;
        }
        if (params.canvasContext !== undefined) {
            this.canvasContext = params.canvasContext;
        }
        if (params.canvasWidth === undefined) {
            this.__canvasWidth.set(300);
        }
        if (params.canvasHeight === undefined) {
            this.__canvasHeight.set(400);
        }
        if (params.trigger !== undefined) {
            this.trigger = params.trigger;
        }
        if (params.particles !== undefined) {
            this.particles = params.particles;
        }
        if (params.isAnimating !== undefined) {
            this.isAnimating = params.isAnimating;
        }
    }
    updateStateVars(params: ConfettiEffect_Params) {
        this.__canvasWidth.reset(params.canvasWidth);
        this.__canvasHeight.reset(params.canvasHeight);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__canvasWidth.purgeDependencyOnElmtId(rmElmtId);
        this.__canvasHeight.purgeDependencyOnElmtId(rmElmtId);
        this.__trigger.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__canvasWidth.aboutToBeDeleted();
        this.__canvasHeight.aboutToBeDeleted();
        this.__trigger.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private settings: RenderingContextSettings;
    private canvasContext: CanvasRenderingContext2D;
    private __canvasWidth: SynchedPropertySimpleOneWayPU<number>;
    get canvasWidth() {
        return this.__canvasWidth.get();
    }
    set canvasWidth(newValue: number) {
        this.__canvasWidth.set(newValue);
    }
    private __canvasHeight: SynchedPropertySimpleOneWayPU<number>;
    get canvasHeight() {
        return this.__canvasHeight.get();
    }
    set canvasHeight(newValue: number) {
        this.__canvasHeight.set(newValue);
    }
    private __trigger: ObservedPropertySimplePU<boolean>;
    get trigger() {
        return this.__trigger.get();
    }
    set trigger(newValue: boolean) {
        this.__trigger.set(newValue);
    }
    private particles: ConfettiParticle[];
    private isAnimating: boolean;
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
     */
    startConfetti() {
        this.isAnimating = true;
        this.particles = [];
        // Create particles
        const particleCount = 80;
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(this.createParticle());
        }
        this.animate();
    }
    /**
     * Create a single confetti particle.
     */
    createParticle(): ConfettiParticle {
        const colors = ColorConstants.CONFETTI_COLORS;
        const particle: ConfettiParticle = new ConfettiParticle();
        // Start from center-top area
        particle.x = this.canvasWidth / 2 + (Math.random() - 0.5) * 100;
        particle.y = this.canvasHeight * 0.3;
        // Random velocity (explosion effect)
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 8;
        particle.vx = Math.cos(angle) * speed;
        particle.vy = Math.sin(angle) * speed - 5; // Bias upward
        particle.color = colors[Math.floor(Math.random() * colors.length)];
        particle.size = 4 + Math.random() * 8;
        particle.rotation = Math.random() * 360;
        particle.rotationSpeed = (Math.random() - 0.5) * 15;
        particle.opacity = 1;
        particle.shape = Math.floor(Math.random() * 2);
        return particle;
    }
    /**
     * Animation loop.
     */
    animate() {
        if (!this.isAnimating) {
            return;
        }
        // Clear canvas
        this.canvasContext.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
        // Update and draw particles
        let activeParticles = 0;
        for (let particle of this.particles) {
            if (particle.opacity <= 0) {
                continue;
            }
            activeParticles++;
            // Apply gravity
            particle.vy += 0.15;
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.rotation += particle.rotationSpeed;
            // Fade out
            if (particle.y > this.canvasHeight * 0.5) {
                particle.opacity -= 0.02;
            }
            // Draw particle
            this.drawParticle(particle);
        }
        // Continue animation if there are active particles
        if (activeParticles > 0) {
            // Use setTimeout for next frame (approximation of requestAnimationFrame)
            setTimeout(() => {
                this.animate();
            }, 16); // ~60fps
        }
        else {
            this.stopAnimation();
        }
    }
    /**
     * Draw a single particle.
     */
    drawParticle(particle: ConfettiParticle) {
        this.canvasContext.save();
        this.canvasContext.globalAlpha = Math.max(0, particle.opacity);
        this.canvasContext.translate(particle.x, particle.y);
        this.canvasContext.rotate(particle.rotation * Math.PI / 180);
        this.canvasContext.fillStyle = particle.color;
        if (particle.shape === 0) {
            // Rectangle
            this.canvasContext.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2);
        }
        else {
            // Circle
            this.canvasContext.beginPath();
            this.canvasContext.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
            this.canvasContext.fill();
        }
        this.canvasContext.restore();
    }
    /**
     * Stop animation.
     */
    stopAnimation() {
        this.isAnimating = false;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Canvas.create(this.canvasContext);
            Canvas.debugLine("entry/src/main/ets/view/ConfettiEffect.ets(185:5)", "entry");
            Canvas.width(this.canvasWidth);
            Canvas.height(this.canvasHeight);
            Canvas.onReady(() => {
                // Canvas is ready
            });
        }, Canvas);
        Canvas.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
