import {
  r as r3
} from "./chunk-QRGEESYM.js";
import {
  CommonModule,
  Component,
  FormsModule,
  I,
  Injectable,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
  IonicModule,
  J as J2,
  M,
  NgControlStatus,
  NgModel,
  NgModule,
  OverlayBaseController,
  P,
  Q,
  RouterModule,
  SelectValueAccessorDirective,
  T,
  U,
  V,
  W,
  an,
  b,
  cn,
  dn,
  ln,
  n as n2,
  nn as nn2,
  o,
  q,
  r as r2,
  s,
  setClassMetadata,
  w,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-RMKP737X.js";
import "./chunk-YDCQK2AQ.js";
import "./chunk-F3HDG3BG.js";
import "./chunk-SA4KQ6XV.js";
import "./chunk-3QZUA3RY.js";
import "./chunk-6TUUL4JH.js";
import "./chunk-PHQPVYV3.js";
import "./chunk-CRHJSNZV.js";
import "./chunk-JDU76BUI.js";
import {
  r
} from "./chunk-5CXVNNK5.js";
import {
  f
} from "./chunk-3NIVOUTI.js";
import {
  n
} from "./chunk-S3JUOECW.js";
import "./chunk-UKYOW4OC.js";
import {
  A,
  J,
  Kn,
  Rt,
  Vn,
  Y,
  _t,
  d,
  e,
  nn,
  re
} from "./chunk-OKRAT7ZC.js";
import "./chunk-T3766TML.js";
import "./chunk-P7TGJZIK.js";
import "./chunk-S2KOUUL5.js";
import "./chunk-G5UKHE6E.js";
import "./chunk-4I5SGUR3.js";
import "./chunk-4DPUZB4Y.js";
import "./chunk-RFTNKGWN.js";
import "./chunk-QLWT3WRV.js";
import "./chunk-NZ66OLFN.js";
import "./chunk-WH5GTO7A.js";
import "./chunk-CMMZVARR.js";
import "./chunk-QHYK3LJO.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-PAXKX5KU.js";

// node_modules/@ionic/core/components/p-B5YExYUd.js
var m = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.__attachShadow(), this.type = "bounded";
  }
  async addRipple(t2, n5) {
    return new Promise(((e4) => {
      J((() => {
        const i2 = this.el.getBoundingClientRect(), o4 = i2.width, r5 = i2.height, s6 = Math.sqrt(o4 * o4 + r5 * r5), m2 = Math.max(r5, o4), u2 = this.unbounded ? m2 : s6 + f2, p2 = Math.floor(m2 * l), d2 = u2 / p2;
        let b2 = t2 - i2.left, k = n5 - i2.top;
        this.unbounded && (b2 = 0.5 * o4, k = 0.5 * r5);
        const w2 = b2 - 0.5 * p2, y = k - 0.5 * p2, h = 0.5 * o4 - b2, g = 0.5 * r5 - k;
        Y((() => {
          const t3 = document.createElement("div");
          t3.classList.add("ripple-effect");
          const n6 = t3.style;
          n6.top = y + "px", n6.left = w2 + "px", n6.width = n6.height = p2 + "px", n6.setProperty("--final-scale", `${d2}`), n6.setProperty("--translate-end", `${h}px, ${g}px`), (this.el.shadowRoot || this.el).appendChild(t3), setTimeout((() => {
            e4((() => {
              c(t3);
            }));
          }), 325);
        }));
      }));
    }));
  }
  get unbounded() {
    return "unbounded" === this.type;
  }
  render() {
    const t2 = P(this);
    return Rt(_t, { key: "2302f087ab1c6755355736e4ca77309c5fdcf185", role: "presentation", class: { [t2]: true, unbounded: this.unbounded } });
  }
  get el() {
    return this;
  }
  static get style() {
    return ":host{left:0;right:0;top:0;bottom:0;position:absolute;contain:strict;pointer-events:none}:host(.unbounded){contain:layout size style}.ripple-effect{border-radius:50%;position:absolute;background-color:currentColor;color:inherit;contain:strict;opacity:0;-webkit-animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;animation:225ms rippleAnimation forwards, 75ms fadeInAnimation forwards;will-change:transform, opacity;pointer-events:none}.fade-out{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1));-webkit-animation:150ms fadeOutAnimation forwards;animation:150ms fadeOutAnimation forwards}@-webkit-keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@keyframes rippleAnimation{from{-webkit-animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1);-webkit-transform:scale(1);transform:scale(1)}to{-webkit-transform:translate(var(--translate-end)) scale(var(--final-scale, 1));transform:translate(var(--translate-end)) scale(var(--final-scale, 1))}}@-webkit-keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@keyframes fadeInAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0}to{opacity:0.16}}@-webkit-keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}@keyframes fadeOutAnimation{from{-webkit-animation-timing-function:linear;animation-timing-function:linear;opacity:0.16}to{opacity:0}}";
  }
}, [1, "ion-ripple-effect", { type: [1], addRipple: [64] }]);
var c = (t2) => {
  t2.classList.add("fade-out"), setTimeout((() => {
    t2.remove();
  }), 200);
};
var f2 = 10;
var l = 0.5;
function u() {
  "undefined" != typeof customElements && ["ion-ripple-effect"].forEach(((t2) => {
    "ion-ripple-effect" === t2 && (customElements.get(re(t2)) || customElements.define(re(t2), m));
  }));
}

// node_modules/@ionic/core/components/p-B-hirT0v.js
var t = () => {
  let t2;
  return { lock: async () => {
    const e4 = t2;
    let n5;
    return t2 = new Promise(((t3) => n5 = t3)), void 0 !== e4 && await e4, n5;
  } };
};

// node_modules/@ionic/core/components/p-8KzDdVGg.js
var s2 = ({ overlay: s6, edge: n5 }) => Rt("div", { class: "ion-overlay-focus-boundary", tabIndex: 0, "aria-hidden": "true", onFocus: (o4) => ((o5, s7, n6) => {
  const e4 = o5.shadowRoot ? o5 : o5.querySelector(".ion-overlay-wrapper");
  if (!e4) return;
  const t2 = s7.relatedTarget, i2 = null !== t2 && t2 !== o5 && (o5.contains(t2) || true === o5.shadowRoot?.contains(t2));
  ("start" === n6 ? !i2 : i2) ? b(e4, o5) : w(e4, o5);
})(s6, o4, n5) });

// node_modules/@ionic/core/components/p-B2mPmeop.js
var c2 = Kn(class extends A {
  constructor(o4) {
    super(), false !== o4 && this.__registerHost(), this.__attachShadow(), this.ionBackdropTap = nn(this, "ionBackdropTap", 7), this.visible = true, this.tappable = true, this.stopPropagation = true;
  }
  onMouseDown(o4) {
    this.emitTap(o4);
  }
  emitTap(o4) {
    this.stopPropagation && (o4.preventDefault(), o4.stopPropagation()), this.tappable && this.ionBackdropTap.emit();
  }
  render() {
    const o4 = P(this);
    return Rt(_t, { key: "14141148f4a22371b8ad7cb9dcdc32398ec109aa", "aria-hidden": "true", class: { [o4]: true, "backdrop-hide": !this.visible, "backdrop-no-tappable": !this.tappable } });
  }
  static get style() {
    return { ios: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}", md: ":host{left:0;right:0;top:0;bottom:0;display:block;position:absolute;-webkit-transform:translateZ(0);transform:translateZ(0);contain:strict;cursor:pointer;opacity:0.01;-ms-touch-action:none;touch-action:none;z-index:2}:host(.backdrop-hide){background:transparent}:host(.backdrop-no-tappable){cursor:auto}:host{background-color:var(--ion-backdrop-color, #000)}" };
  }
}, [33, "ion-backdrop", { visible: [4], tappable: [4], stopPropagation: [4, "stop-propagation"] }, [[2, "click", "onMouseDown"]]]);
function e2() {
  "undefined" != typeof customElements && ["ion-backdrop"].forEach(((o4) => {
    "ion-backdrop" === o4 && (customElements.get(re(o4)) || customElements.define(re(o4), c2));
  }));
}

// node_modules/@ionic/core/components/p-CEW4RXZO.js
var s3;
var n3;
!(function(t2) {
  t2.Heavy = "HEAVY", t2.Medium = "MEDIUM", t2.Light = "LIGHT";
})(s3 || (s3 = {})), (function(t2) {
  t2.Success = "SUCCESS", t2.Warning = "WARNING", t2.Error = "ERROR";
})(n3 || (n3 = {}));
var i = { getEngine() {
  const s6 = r3();
  if (s6?.isPluginAvailable("Haptics")) return s6.Plugins.Haptics;
}, available() {
  if (!this.getEngine()) return false;
  const s6 = r3();
  return "web" !== s6?.getPlatform() || "undefined" != typeof navigator && void 0 !== navigator.vibrate;
}, impact(t2) {
  const s6 = this.getEngine();
  s6 && s6.impact({ style: t2.style });
}, notification(t2) {
  const s6 = this.getEngine();
  s6 && s6.notification({ type: t2.type });
}, selection() {
  this.impact({ style: s3.Light });
}, selectionStart() {
  const t2 = this.getEngine();
  t2 && t2.selectionStart();
}, selectionChanged() {
  const t2 = this.getEngine();
  t2 && t2.selectionChanged();
}, selectionEnd() {
  const t2 = this.getEngine();
  t2 && t2.selectionEnd();
} };
var e3 = () => i.available();
var a = () => {
  e3() && i.selectionStart();
};
var c3 = () => {
  e3() && i.selectionChanged();
};
var r4 = () => {
  e3() && i.selectionEnd();
};

// node_modules/@ionic/core/components/p-BQRRx8hK.js
var s4 = (s6, a3) => {
  let i2, c4;
  const d2 = (t2, o4, e4) => {
    if ("undefined" == typeof document) return;
    const n5 = document.elementFromPoint(t2, o4);
    n5 && a3(n5) && !n5.disabled ? n5 !== i2 && (p2(), m2(n5, e4)) : p2();
  }, m2 = (o4, e4) => {
    i2 = o4, c4 || (c4 = i2);
    const n5 = i2;
    Y((() => n5.classList.add("ion-activated"))), e4();
  }, p2 = (o4 = false) => {
    if (!i2) return;
    const e4 = i2;
    Y((() => e4.classList.remove("ion-activated"))), o4 && c4 !== i2 && i2.click(), i2 = void 0;
  };
  return n({ el: s6, gestureName: "buttonActiveDrag", threshold: 0, onStart: (t2) => d2(t2.currentX, t2.currentY, a), onMove: (t2) => d2(t2.currentX, t2.currentY, c3), onEnd: () => {
    p2(true), r4(), c4 = void 0;
  } });
};

// node_modules/@ionic/core/components/p-DxAKY2xh.js
var s5 = (e4, n5, o4) => {
  if (e4.nodeType === Node.TEXT_NODE) return e4.textContent ?? "";
  if (e4.nodeType !== Node.ELEMENT_NODE) return null;
  const r5 = e4, c4 = r5.tagName.toLowerCase(), a3 = `${n5}-${o4}`, i2 = { key: a3 };
  for (let t2 = 0; t2 < r5.attributes.length; t2++) {
    const e5 = r5.attributes.item(t2);
    i2[e5.name] = e5.value;
  }
  const l2 = Array.from(r5.childNodes).map(((t2, e5) => s5(t2, a3, e5))).filter(((t2) => null !== t2));
  return Rt(c4, i2, l2);
};
var n4 = (n5, o4, r5, c4 = false) => {
  const a3 = c4 ? "span" : "div", i2 = `${r5}-${n5}`;
  return n2(o4), Rt(a3, { class: r5, key: i2 }, Array.from(o4.childNodes).map(((t2, e4) => s5(t2, i2, e4))));
};
var o2 = (e4, s6, o4 = false) => {
  const { id: r5, label: c4, startContent: a3, endContent: i2, description: l2 } = e4, $ = !!a3 || !!i2 || !!l2, p2 = o4 ? "span" : "div";
  if (!($ || "string" != typeof c4 && c4)) return Rt(p2, { class: s6, key: `${s6}-${r5}` }, c4);
  const y = "string" != typeof c4 && c4 ? n4(r5, c4, `${s6}-text`, o4) : Rt(p2, { key: `${s6}-label-${r5}` }, c4);
  return $ ? Rt(p2, { class: `${s6} ${s6}-has-rich-content`, key: `${s6}-${r5}` }, a3 && n4(r5, a3, "select-option-start", o4), Rt(p2, { class: "select-option-content", key: `${s6}-content-${r5}` }, y, l2 && Rt(p2, { class: "select-option-description", key: `${s6}-desc-${r5}` }, l2)), i2 && n4(r5, i2, "select-option-end", o4)) : Rt(p2, { class: s6, key: `${s6}-${r5}` }, y);
};

// node_modules/@ionic/core/components/p-BSQPZ79H.js
var a2 = (a3, o4, s6) => "ios" === a3 && "radio" === o4 && "modal" !== s6 ? "start" : "end";
var o3 = (a3, o4, s6) => "ios" === a3 && "radio" === o4 && "modal" !== s6 ? "space-between" : "start";

// node_modules/@ionic/core/components/p-BI0fCetH.js
var H = (t2) => {
  const e4 = r(), i2 = r(), o4 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), o4.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: "0.01", transform: "scale(1.1)" }, { offset: 1, opacity: "1", transform: "scale(1)" }]), e4.addElement(t2).easing("ease-in-out").duration(200).addAnimation([i2, o4]);
};
var L = (t2) => {
  const e4 = r(), i2 = r(), o4 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), o4.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: 0.99, transform: "scale(1)" }, { offset: 1, opacity: 0, transform: "scale(0.9)" }]), e4.addElement(t2).easing("ease-in-out").duration(200).addAnimation([i2, o4]);
};
var G = (t2) => {
  const e4 = r(), i2 = r(), o4 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", 0.01, "var(--backdrop-opacity)").beforeStyles({ "pointer-events": "none" }).afterClearStyles(["pointer-events"]), o4.addElement(t2.querySelector(".alert-wrapper")).keyframes([{ offset: 0, opacity: "0.01", transform: "scale(0.9)" }, { offset: 1, opacity: "1", transform: "scale(1)" }]), e4.addElement(t2).easing("ease-in-out").duration(150).addAnimation([i2, o4]);
};
var K = (t2) => {
  const e4 = r(), i2 = r(), o4 = r();
  return i2.addElement(t2.querySelector("ion-backdrop")).fromTo("opacity", "var(--backdrop-opacity)", 0), o4.addElement(t2.querySelector(".alert-wrapper")).fromTo("opacity", 0.99, 0), e4.addElement(t2).easing("ease-in-out").duration(150).addAnimation([i2, o4]);
};
var R = Kn(class extends A {
  constructor(t2) {
    super(), false !== t2 && this.__registerHost(), this.didPresent = nn(this, "ionAlertDidPresent", 7), this.willPresent = nn(this, "ionAlertWillPresent", 7), this.willDismiss = nn(this, "ionAlertWillDismiss", 7), this.didDismiss = nn(this, "ionAlertDidDismiss", 7), this.didPresentShorthand = nn(this, "didPresent", 7), this.willPresentShorthand = nn(this, "willPresent", 7), this.willDismissShorthand = nn(this, "willDismiss", 7), this.didDismissShorthand = nn(this, "didDismiss", 7), this.delegateController = dn(this), this.lockController = t(), this.triggerController = cn(), this.cancelButtonController = ln(), this.customHTMLEnabled = e.get("innerHTMLTemplatesEnabled", s), this.processedInputs = [], this.processedButtons = [], this.isButtonGroupWrapped = false, this.presented = false, this.hasController = false, this.keyboardClose = true, this.buttons = [], this.inputs = [], this.backdropDismiss = true, this.translucent = false, this.animated = true, this.isOpen = false, this.onCheckboxKeydown = (t3) => {
      "Enter" === t3.key && t3.preventDefault();
    }, this.onBackdropTap = () => {
      this.dismiss(void 0, an);
    }, this.dispatchCancelHandler = (t3) => {
      if (U(t3.detail.role)) {
        const t4 = this.cancelButtonController.getCancelButton(this.processedButtons);
        this.callButtonHandler(t4);
      }
    };
  }
  onIsOpenChange(t2, e4) {
    true === t2 && false === e4 ? this.present() : false === t2 && true === e4 && this.dismiss();
  }
  triggerChanged() {
    const { trigger: t2, el: e4, triggerController: i2 } = this;
    t2 && i2.addClickListener(e4, t2);
  }
  onKeydown(t2) {
    const e4 = new Set(this.processedInputs.map(((t3) => t3.type)));
    if (t2.target.classList.contains("alert-wrapper") && "Tab" === t2.key && t2.shiftKey) {
      t2.preventDefault();
      const e5 = this.wrapperEl?.querySelector(".alert-button:last-child");
      return void e5.focus();
    }
    if (!e4.has("radio") || t2.target && !this.el.contains(t2.target) || t2.target.classList.contains("alert-button")) return;
    const i2 = this.el.querySelectorAll(".alert-radio"), o4 = Array.from(i2).filter(((t3) => !t3.disabled)), r5 = o4.findIndex(((e5) => e5.id === t2.target.id));
    let a3;
    if (["ArrowDown", "ArrowRight"].includes(t2.key) && (a3 = r5 === o4.length - 1 ? o4[0] : o4[r5 + 1]), ["ArrowUp", "ArrowLeft"].includes(t2.key) && (a3 = 0 === r5 ? o4[o4.length - 1] : o4[r5 - 1]), a3 && o4.includes(a3)) {
      const t3 = this.processedInputs.find(((t4) => t4.id === a3?.id));
      t3 && (this.rbClick(t3), a3.focus());
    }
  }
  buttonsChanged() {
    this.processedButtons = this.buttons.map(((t2) => "string" == typeof t2 ? { text: t2, role: "cancel" === t2.toLowerCase() ? "cancel" : void 0 } : t2)), this.isButtonGroupWrapped = false, this.checkButtonGroupWrap();
  }
  inputsChanged() {
    const t2 = this.inputs, e4 = t2.find(((t3) => !t3.disabled)), i2 = t2.find(((t3) => t3.checked && !t3.disabled)) || e4, o4 = new Set(t2.map(((t3) => t3.type)));
    o4.has("checkbox") && o4.has("radio") && d(`[ion-alert] - Alert cannot mix input types: ${Array.from(o4.values()).join("/")}. Please see alert docs for more info.`), this.inputType = o4.values().next().value, this.processedInputs = t2.map(((t3, e5) => __spreadProps(__spreadValues({}, t3), { type: t3.type || "text", name: t3.name || `${e5}`, placeholder: t3.placeholder || "", checked: !!t3.checked, disabled: !!t3.disabled, id: t3.id || `alert-input-${this.overlayIndex}-${e5}`, cssClass: t3.cssClass ?? "", attributes: t3.attributes || {}, tabindex: "radio" === t3.type && t3 !== i2 ? -1 : 0 })));
  }
  connectedCallback() {
    I(this.el), this.triggerChanged(), this.setupButtonGroupResizeObserver(), this.setupButtonActiveGesture(), this.presented && q(this.el);
  }
  componentWillLoad() {
    this.htmlAttributes?.id || M(this.el), this.inputsChanged(), this.buttonsChanged();
  }
  disconnectedCallback() {
    this.triggerController.removeClickListener(), this.gesture && (this.gesture.destroy(), this.gesture = void 0), this.presented && V(), this.buttonGroupResizeObserver?.disconnect(), this.buttonGroupResizeObserver = void 0;
  }
  setupButtonActiveGesture() {
    !this.gesture && "ios" === P(this) && this.wrapperEl && (this.gesture = s4(this.wrapperEl, ((t2) => t2.classList.contains("alert-button"))), this.gesture.enable(true));
  }
  componentDidLoad() {
    this.setupButtonActiveGesture(), this.setupButtonGroupResizeObserver(), true === this.isOpen && f((() => this.present())), this.triggerChanged();
  }
  async present() {
    const t2 = await this.lockController.lock();
    await this.delegateController.attachViewToDom(), await J2(this, "alertEnter", H, G).then((() => {
      if (1 === this.buttons.length && 0 === this.inputs.length) {
        const t3 = this.wrapperEl?.querySelector(".alert-button");
        t3.focus();
      } else this.wrapperEl?.focus();
    })), t2();
  }
  async dismiss(t2, e4) {
    const i2 = await this.lockController.lock(), o4 = await W(this, t2, e4, "alertLeave", L, K);
    return o4 && this.delegateController.removeViewFromDom(), i2(), o4;
  }
  onDidDismiss() {
    return Q(this.el, "ionAlertDidDismiss");
  }
  onWillDismiss() {
    return Q(this.el, "ionAlertWillDismiss");
  }
  rbClick(t2) {
    for (const e4 of this.processedInputs) e4.checked = e4 === t2, e4.tabindex = e4 === t2 ? 0 : -1;
    this.activeId = t2.id, nn2(t2.handler, t2), Vn(this);
  }
  cbClick(t2) {
    t2.checked = !t2.checked, nn2(t2.handler, t2), Vn(this);
  }
  async buttonClick(t2) {
    const e4 = t2.role, i2 = this.getValues();
    if (U(e4)) return this.cancelButtonController.setPressedButton(t2), this.dismiss({ values: i2 }, e4);
    const o4 = await this.callButtonHandler(t2, i2);
    return false !== o4 && this.dismiss(__spreadValues({ values: i2 }, o4), t2.role);
  }
  async callButtonHandler(t2, e4) {
    if (t2?.handler) {
      const i2 = await nn2(t2.handler, e4);
      if (false === i2) return false;
      if ("object" == typeof i2) return i2;
    }
    return {};
  }
  getValues() {
    if (0 === this.processedInputs.length) return;
    if ("radio" === this.inputType) {
      const t3 = this.processedInputs.find(((t4) => !!t4.checked));
      return t3 ? t3.value : void 0;
    }
    if ("checkbox" === this.inputType) return this.processedInputs.filter(((t3) => t3.checked)).map(((t3) => t3.value));
    const t2 = {};
    return this.processedInputs.forEach(((e4) => {
      t2[e4.name] = e4.value || "";
    })), t2;
  }
  renderAlertInputs() {
    switch (this.inputType) {
      case "checkbox":
        return this.renderCheckbox();
      case "radio":
        return this.renderRadio();
      default:
        return this.renderInput();
    }
  }
  renderCheckbox() {
    const t2 = this.processedInputs, e4 = P(this);
    return 0 === t2.length ? null : Rt("div", { class: "alert-checkbox-group" }, t2.map(((t3) => {
      const i2 = t3, o4 = { id: i2.id, label: i2.label, startContent: i2.startContent, endContent: i2.endContent, description: i2.description }, r5 = a2(e4, "checkbox"), a3 = o3(e4, "checkbox");
      return Rt("button", { type: "button", onClick: () => this.cbClick(t3), onKeyDown: this.onCheckboxKeydown, "aria-checked": `${t3.checked}`, id: t3.id, disabled: t3.disabled, tabIndex: t3.tabindex, role: "checkbox", class: __spreadProps(__spreadValues({}, r2(t3.cssClass)), { "alert-tappable": true, "alert-checkbox": true, "alert-checkbox-button": true, "ion-focusable": !t3.disabled, "ion-activatable": !t3.disabled, "alert-checkbox-button-disabled": t3.disabled || false }) }, Rt("div", { class: { "alert-button-inner": true, [`checkbox-label-placement-${i2.labelPlacement ?? r5}`]: true, [`checkbox-justify-${i2.justify ?? a3}`]: true } }, Rt("div", { class: "alert-checkbox-icon" }, Rt("div", { class: "alert-checkbox-inner" })), o2(o4, "alert-checkbox-label")), "md" === e4 && Rt("ion-ripple-effect", null));
    })));
  }
  renderRadio() {
    const t2 = this.processedInputs, e4 = P(this);
    return 0 === t2.length ? null : Rt("div", { class: "alert-radio-group", role: "radiogroup", "aria-activedescendant": this.activeId }, t2.map(((t3) => {
      const i2 = t3, o4 = { id: i2.id, label: i2.label, startContent: i2.startContent, endContent: i2.endContent, description: i2.description }, r5 = a2(e4, "radio"), a3 = o3(e4, "radio");
      return Rt("button", { type: "button", onClick: () => this.rbClick(t3), "aria-checked": `${t3.checked}`, disabled: t3.disabled, id: t3.id, tabIndex: t3.tabindex, class: __spreadProps(__spreadValues({}, r2(t3.cssClass)), { "alert-radio-button": true, "alert-tappable": true, "alert-radio": true, "ion-focusable": !t3.disabled, "ion-activatable": !t3.disabled, "alert-radio-button-disabled": t3.disabled || false }), role: "radio" }, Rt("div", { class: { "alert-button-inner": true, [`radio-label-placement-${i2.labelPlacement ?? r5}`]: true, [`radio-justify-${i2.justify ?? a3}`]: true } }, Rt("div", { class: "alert-radio-icon" }, Rt("div", { class: "alert-radio-inner" })), o2(o4, "alert-radio-label")));
    })));
  }
  renderInput() {
    const t2 = this.processedInputs;
    return 0 === t2.length ? null : Rt("div", { class: "alert-input-group" }, t2.map(((t3) => Rt("div", { class: "alert-input-wrapper" }, "textarea" === t3.type ? Rt("textarea", __spreadProps(__spreadValues({ placeholder: t3.placeholder, value: t3.value, id: t3.id, tabIndex: t3.tabindex }, t3.attributes), { disabled: t3.attributes?.disabled ?? t3.disabled, class: Y2(t3), onInput: (e4) => {
      t3.value = e4.target.value, t3.attributes?.onInput && t3.attributes.onInput(e4);
    } })) : Rt("input", __spreadProps(__spreadValues({ placeholder: t3.placeholder, type: t3.type, min: t3.min, max: t3.max, value: t3.value, id: t3.id, tabIndex: t3.tabindex }, t3.attributes), { disabled: t3.attributes?.disabled ?? t3.disabled, class: Y2(t3), onInput: (e4) => {
      t3.value = e4.target.value, t3.attributes?.onInput && t3.attributes.onInput(e4);
    } }))))));
  }
  setupButtonGroupResizeObserver() {
    this.buttonGroupEl && "undefined" != typeof ResizeObserver && (this.buttonGroupResizeObserver?.disconnect(), this.buttonGroupResizeObserver = new ResizeObserver((() => this.checkButtonGroupWrap())), this.buttonGroupResizeObserver.observe(this.buttonGroupEl), this.checkButtonGroupWrap());
  }
  checkButtonGroupWrap() {
    f((() => {
      if (!this.buttonGroupResizeObserver) return;
      const t2 = this.buttonGroupEl;
      if (!t2) return;
      const e4 = Array.from(t2.querySelectorAll(".alert-button"));
      if (e4.length < 2) return void (this.isButtonGroupWrapped = false);
      const i2 = e4[0].offsetTop;
      this.isButtonGroupWrapped = e4.some(((t3) => t3.offsetTop !== i2));
    }));
  }
  renderAlertButtons() {
    const t2 = this.processedButtons, e4 = P(this);
    return Rt("div", { class: { "alert-button-group": true, "alert-button-group-vertical": t2.length > 2 || this.isButtonGroupWrapped }, ref: (t3) => this.buttonGroupEl = t3 }, t2.map(((t3) => Rt("button", __spreadProps(__spreadValues({}, t3.htmlAttributes), { type: "button", id: t3.id, class: M2(t3), tabIndex: 0, onClick: () => this.buttonClick(t3) }), Rt("span", { class: "alert-button-inner" }, t3.text), "md" === e4 && Rt("ion-ripple-effect", null)))));
  }
  renderAlertMessage(t2) {
    const { customHTMLEnabled: e4, message: i2 } = this;
    return e4 ? Rt("div", { id: t2, class: "alert-message", innerHTML: o(i2) }) : Rt("div", { id: t2, class: "alert-message" }, i2);
  }
  render() {
    const { overlayIndex: t2, header: e4, subHeader: i2, message: o4, htmlAttributes: r5 } = this, a3 = P(this), l2 = `alert-${t2}-hdr`, c4 = `alert-${t2}-msg`, d2 = `alert-${t2}-sub-hdr`, p2 = this.inputs.length > 0 || this.buttons.length > 0 ? "alertdialog" : "alert", b2 = e4 && i2 ? `${l2} ${d2}` : e4 ? l2 : i2 ? d2 : null;
    return Rt(_t, { key: "34098847a42a4a3d8247f5ecd5104aa70f4e0776", tabindex: "-1", style: { zIndex: `${2e4 + t2}` }, class: __spreadProps(__spreadValues({}, r2(this.cssClass)), { [a3]: true, "overlay-hidden": true, "alert-translucent": this.translucent }), onIonAlertWillDismiss: this.dispatchCancelHandler, onIonBackdropTap: this.onBackdropTap }, Rt("ion-backdrop", { key: "6cefbd420bea2968a71d618749f02dfc8645e1be", tappable: this.backdropDismiss }), Rt(s2, { key: "13312a9087025a187561c9ced86e59eea48901b6", overlay: this.el, edge: "start" }), Rt("div", __spreadValues({ key: "feb0349ea7f0d3e5a3bda45d5d7d99e82ea06fcf", class: "alert-wrapper ion-overlay-wrapper", role: p2, "aria-modal": "true", "aria-labelledby": b2, "aria-describedby": void 0 !== o4 ? c4 : null, tabindex: "0", ref: (t3) => this.wrapperEl = t3 }, r5), Rt("div", { key: "2fe1d07b673707ea22322e1b932edcb529ee8599", class: "alert-head" }, e4 && Rt("h2", { key: "bcc3b1808b02fc5c1fbd5ac44f70dabe49f487d1", id: l2, class: "alert-title" }, e4), i2 && !e4 && Rt("h2", { key: "e0848101ade1b499bdf66610a2084cba18fd9acf", id: d2, class: "alert-sub-title" }, i2), i2 && e4 && Rt("h3", { key: "aaef7c1d72e80828ae4a70edf12c08d3d80193f3", id: d2, class: "alert-sub-title" }, i2)), this.renderAlertMessage(c4), this.renderAlertInputs(), this.renderAlertButtons()), Rt(s2, { key: "19287f879b40d1c5e5f99b800a63e2b4f5d1b717", overlay: this.el, edge: "end" }));
  }
  get el() {
    return this;
  }
  static get watchers() {
    return { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], buttons: [{ buttonsChanged: 0 }], inputs: [{ inputsChanged: 0 }] };
  }
  static get style() {
    return { ios: '.action-sheet-button-label-has-rich-content.sc-ion-alert-ios,.alert-radio-label-has-rich-content.sc-ion-alert-ios,.alert-checkbox-label-has-rich-content.sc-ion-alert-ios,.select-option-label-has-rich-content.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:16px}.action-sheet-button-label-has-rich-content.sc-ion-alert-ios,.alert-radio-label-has-rich-content.sc-ion-alert-ios,.alert-checkbox-label-has-rich-content.sc-ion-alert-ios,.select-option-content.sc-ion-alert-ios{-ms-flex:1;flex:1}.action-sheet-button-label-text.sc-ion-alert-ios,.alert-checkbox-label-text.sc-ion-alert-ios,.alert-radio-label-text.sc-ion-alert-ios,.select-option-label-text.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:12px}.select-option-start.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:8px}.select-option-description.sc-ion-alert-ios{padding-left:0;padding-right:0;padding-top:5px;padding-bottom:0;display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));font-size:0.75rem}.select-option-label.sc-ion-alert-ios:not(.select-option-label-has-rich-content){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.select-option-label-has-rich-content.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}ion-radio.select-option-has-rich-content.sc-ion-alert-ios::part(label),ion-radio.select-option-has-rich-content.sc-ion-alert-ios [part~="label"],ion-checkbox.select-option-has-rich-content.sc-ion-alert-ios::part(label),ion-checkbox.select-option-has-rich-content.sc-ion-alert-ios [part~="label"],.select-option-content.sc-ion-alert-ios{-ms-flex:1;flex:1;white-space:normal}.select-option-start.sc-ion-alert-ios>ion-avatar.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>ion-img.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>ion-thumbnail.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>img.sc-ion-alert-ios,.select-option-start.sc-ion-alert-ios>svg.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-avatar.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-img.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-thumbnail.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>img.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>svg.sc-ion-alert-ios{width:44px;height:44px}.select-option-start.sc-ion-alert-ios>ion-icon.sc-ion-alert-ios,.select-option-end.sc-ion-alert-ios>ion-icon.sc-ion-alert-ios{font-size:28px}.action-sheet-button-label-text.sc-ion-alert-ios{-ms-flex-pack:center;justify-content:center}.select-option-has-rich-content.sc-ion-alert-ios{-webkit-padding-end:16px;padding-inline-end:16px}.sc-ion-alert-ios-h{--min-width:250px;--width:auto;--min-height:auto;--height:auto;--max-height:90%;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;font-family:var(--ion-font-family, inherit);contain:strict;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:1001}.overlay-hidden.sc-ion-alert-ios-h{display:none}.alert-top.sc-ion-alert-ios-h{padding-top:50px;-ms-flex-align:start;align-items:flex-start}.alert-wrapper.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:content;opacity:0;z-index:10}.alert-title.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-sub-title.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-weight:normal}.alert-message.sc-ion-alert-ios,.alert-input-group.sc-ion-alert-ios{-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-overflow-scrolling:touch;overflow-y:auto;overscroll-behavior-y:contain}.alert-checkbox-label.sc-ion-alert-ios,.alert-radio-label.sc-ion-alert-ios{overflow-wrap:anywhere}@media (any-pointer: coarse){.alert-checkbox-group.sc-ion-alert-ios::-webkit-scrollbar,.alert-radio-group.sc-ion-alert-ios::-webkit-scrollbar,.alert-message.sc-ion-alert-ios::-webkit-scrollbar{display:none}}.alert-input.sc-ion-alert-ios{padding-left:0;padding-right:0;padding-top:10px;padding-bottom:10px;width:100%;border:0;background:inherit;font:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}.alert-button-group.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;width:100%}.alert-button-group-vertical.sc-ion-alert-ios{-ms-flex-direction:column;flex-direction:column;-ms-flex-wrap:nowrap;flex-wrap:nowrap}.alert-button.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;border:0;font-size:0.875rem;line-height:1.25rem;z-index:0}.alert-button.ion-focused.sc-ion-alert-ios,.alert-tappable.ion-focused.sc-ion-alert-ios{background:var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6))}.alert-button-inner.sc-ion-alert-ios{display:-ms-flexbox;display:flex;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit}.radio-label-placement-start.sc-ion-alert-ios,.checkbox-label-placement-start.sc-ion-alert-ios{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.radio-label-placement-end.sc-ion-alert-ios,.checkbox-label-placement-end.sc-ion-alert-ios{-ms-flex-direction:row;flex-direction:row}.radio-justify-start.sc-ion-alert-ios,.checkbox-justify-start.sc-ion-alert-ios{-ms-flex-pack:start;justify-content:start}.radio-justify-end.sc-ion-alert-ios,.checkbox-justify-end.sc-ion-alert-ios{-ms-flex-pack:end;justify-content:end}.radio-justify-space-between.sc-ion-alert-ios,.checkbox-justify-space-between.sc-ion-alert-ios{-ms-flex-pack:justify;justify-content:space-between}.alert-input-disabled.sc-ion-alert-ios,.alert-checkbox-button-disabled.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios,.alert-radio-button-disabled.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios{cursor:default;opacity:0.5;pointer-events:none}.alert-tappable.sc-ion-alert-ios{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;display:-ms-flexbox;display:flex;width:100%;border:0;background:transparent;font-size:inherit;line-height:initial;text-align:start;-webkit-appearance:none;-moz-appearance:none;appearance:none;contain:content}.alert-button.sc-ion-alert-ios,.alert-checkbox.sc-ion-alert-ios,.alert-input.sc-ion-alert-ios,.alert-radio.sc-ion-alert-ios{outline:none}.alert-radio-icon.sc-ion-alert-ios,.alert-checkbox-icon.sc-ion-alert-ios,.alert-checkbox-inner.sc-ion-alert-ios{-webkit-box-sizing:border-box;box-sizing:border-box}textarea.alert-input.sc-ion-alert-ios{min-height:37px;resize:none}.sc-ion-alert-ios-h{--background:var(--ion-overlay-background-color, var(--ion-color-step-100, var(--ion-background-color-step-100, #f9f9f9)));--max-width:clamp(270px, 16.875rem, 324px);--backdrop-opacity:var(--ion-backdrop-opacity, 0.3);font-size:max(14px, 0.875rem)}.alert-wrapper.sc-ion-alert-ios{border-radius:13px;-webkit-box-shadow:none;box-shadow:none;overflow:hidden}.alert-button.sc-ion-alert-ios .alert-button-inner.sc-ion-alert-ios{pointer-events:none}@supports ((-webkit-backdrop-filter: blur(0)) or (backdrop-filter: blur(0))){.alert-translucent.sc-ion-alert-ios-h .alert-wrapper.sc-ion-alert-ios{background:rgba(var(--ion-background-color-rgb, 255, 255, 255), 0.9);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px)}}.alert-head.sc-ion-alert-ios{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:12px;padding-bottom:7px;text-align:center}.alert-title.sc-ion-alert-ios{margin-top:8px;color:var(--ion-text-color, #000);font-size:max(17px, 1.0625rem);font-weight:600}.alert-sub-title.sc-ion-alert-ios{color:var(--ion-color-step-600, var(--ion-text-color-step-400, #666666));font-size:max(14px, 0.875rem)}.alert-message.sc-ion-alert-ios,.alert-input-group.sc-ion-alert-ios{-webkit-padding-start:16px;padding-inline-start:16px;-webkit-padding-end:16px;padding-inline-end:16px;padding-top:0;padding-bottom:21px;color:var(--ion-text-color, #000);font-size:max(13px, 0.8125rem);text-align:center}.alert-message.sc-ion-alert-ios{max-height:240px}.alert-message.sc-ion-alert-ios:empty{padding-left:0;padding-right:0;padding-top:0;padding-bottom:12px}.alert-input.sc-ion-alert-ios{border-radius:7px;margin-top:10px;-webkit-padding-start:7px;padding-inline-start:7px;-webkit-padding-end:7px;padding-inline-end:7px;padding-top:7px;padding-bottom:7px;border:0.55px solid var(--ion-color-step-250, var(--ion-background-color-step-250, #bfbfbf));background-color:var(--ion-background-color, #fff);-webkit-appearance:none;-moz-appearance:none;appearance:none;font-size:1rem}.alert-input.sc-ion-alert-ios::-webkit-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-moz-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios:-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-ios::-ms-clear{display:none}.alert-input.sc-ion-alert-ios::-webkit-date-and-time-value{height:18px}.alert-radio-group.sc-ion-alert-ios,.alert-checkbox-group.sc-ion-alert-ios{-ms-scroll-chaining:none;overscroll-behavior:contain;max-height:240px;border-top:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);overflow-y:auto;-webkit-overflow-scrolling:touch}.alert-tappable.sc-ion-alert-ios{min-height:44px}.alert-radio-label.sc-ion-alert-ios{-webkit-padding-start:13px;padding-inline-start:13px;-webkit-padding-end:13px;padding-inline-end:13px;padding-top:13px;padding-bottom:13px;color:var(--ion-text-color, #000)}[aria-checked=true].sc-ion-alert-ios .alert-radio-label.sc-ion-alert-ios{color:var(--ion-color-primary, #0054e9)}.alert-radio-icon.sc-ion-alert-ios{position:relative;-ms-flex-negative:0;flex-shrink:0;min-width:30px}[aria-checked=true].sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{top:-7px;position:absolute;width:6px;height:12px;-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:2px;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-ios .radio-label-placement-end.sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{inset-inline-end:7px}[aria-checked=true].sc-ion-alert-ios .radio-label-placement-start.sc-ion-alert-ios .alert-radio-inner.sc-ion-alert-ios{inset-inline-start:7px}.alert-checkbox-label.sc-ion-alert-ios{-webkit-padding-start:13px;padding-inline-start:13px;-webkit-padding-end:13px;padding-inline-end:13px;padding-top:13px;padding-bottom:13px;color:var(--ion-text-color, #000)}.alert-checkbox-icon.sc-ion-alert-ios{border-radius:50%;margin-top:10px;margin-bottom:10px;position:relative;-ms-flex-negative:0;flex-shrink:0;width:min(1.375rem, 55.836px);height:min(1.375rem, 55.836px);border-width:0.125rem;border-style:solid;border-color:var(--ion-item-border-color, var(--ion-border-color, var(--ion-color-step-250, var(--ion-background-color-step-250, #c8c7cc))));background-color:var(--ion-item-background, var(--ion-background-color, #fff));contain:strict}.checkbox-label-placement-end.sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{-webkit-margin-start:16px;margin-inline-start:16px;-webkit-margin-end:6px;margin-inline-end:6px}.checkbox-label-placement-start.sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{-webkit-margin-start:6px;margin-inline-start:6px;-webkit-margin-end:16px;margin-inline-end:16px}[aria-checked=true].sc-ion-alert-ios .alert-checkbox-icon.sc-ion-alert-ios{border-color:var(--ion-color-primary, #0054e9);background-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{top:calc(min(1.375rem, 55.836px) / 8);position:absolute;width:calc(min(1.375rem, 55.836px) / 6 + 1px);height:calc(min(1.375rem, 55.836px) * 0.5);-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:0.125rem;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-background-color, #fff)}[aria-checked=true].sc-ion-alert-ios .checkbox-label-placement-end.sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{inset-inline-start:calc(min(1.375rem, 55.836px) / 3)}[aria-checked=true].sc-ion-alert-ios .checkbox-label-placement-start.sc-ion-alert-ios .alert-checkbox-inner.sc-ion-alert-ios{inset-inline-end:calc(min(1.375rem, 55.836px) / 3)}.alert-button-group.sc-ion-alert-ios{-webkit-margin-end:-0.55px;margin-inline-end:-0.55px;-ms-flex-wrap:wrap;flex-wrap:wrap}.alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios{border-right:none}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:none}}[dir=rtl].sc-ion-alert-ios .alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:none}@supports selector(:dir(rtl)){.alert-button-group-vertical.sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child:dir(rtl){border-right:none}}.alert-button.sc-ion-alert-ios{-webkit-padding-start:8px;padding-inline-start:8px;-webkit-padding-end:8px;padding-inline-end:8px;margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;border-radius:0;-ms-flex:1 1 auto;flex:1 1 auto;min-width:50%;height:max(44px, 2.75rem);border-top:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2);background-color:transparent;color:var(--ion-color-primary, #0054e9);font-size:max(17px, 1.0625rem);overflow:hidden}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:first-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:first-child{border-right:0}}[dir=rtl].sc-ion-alert-ios .alert-button.sc-ion-alert-ios:first-child{border-right:0}@supports selector(:dir(rtl)){.alert-button.sc-ion-alert-ios:first-child:dir(rtl){border-right:0}}.alert-button.sc-ion-alert-ios:last-child{border-right:0;font-weight:bold}@supports not selector(:dir(rtl)){[dir=rtl].sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:last-child,[dir=rtl] .sc-ion-alert-ios-h .alert-button.sc-ion-alert-ios:last-child{border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}}[dir=rtl].sc-ion-alert-ios .alert-button.sc-ion-alert-ios:last-child{border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}@supports selector(:dir(rtl)){.alert-button.sc-ion-alert-ios:last-child:dir(rtl){border-right:0.55px solid rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.2)}}.alert-button.ion-activated.sc-ion-alert-ios{background-color:rgba(var(--ion-text-color-rgb, 0, 0, 0), 0.1)}.alert-button-role-destructive.sc-ion-alert-ios,.alert-button-role-destructive.ion-activated.sc-ion-alert-ios,.alert-button-role-destructive.ion-focused.sc-ion-alert-ios{color:var(--ion-color-danger, #c5000f)}', md: '.action-sheet-button-label-has-rich-content.sc-ion-alert-md,.alert-radio-label-has-rich-content.sc-ion-alert-md,.alert-checkbox-label-has-rich-content.sc-ion-alert-md,.select-option-label-has-rich-content.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:16px}.action-sheet-button-label-has-rich-content.sc-ion-alert-md,.alert-radio-label-has-rich-content.sc-ion-alert-md,.alert-checkbox-label-has-rich-content.sc-ion-alert-md,.select-option-content.sc-ion-alert-md{-ms-flex:1;flex:1}.action-sheet-button-label-text.sc-ion-alert-md,.alert-checkbox-label-text.sc-ion-alert-md,.alert-radio-label-text.sc-ion-alert-md,.select-option-label-text.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:12px}.select-option-start.sc-ion-alert-md,.select-option-end.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:8px}.select-option-description.sc-ion-alert-md{padding-left:0;padding-right:0;padding-top:5px;padding-bottom:0;display:block;color:var(--ion-color-step-700, var(--ion-text-color-step-300, #4d4d4d));font-size:0.75rem}.select-option-label.sc-ion-alert-md:not(.select-option-label-has-rich-content){text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.select-option-label-has-rich-content.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}ion-radio.select-option-has-rich-content.sc-ion-alert-md::part(label),ion-radio.select-option-has-rich-content.sc-ion-alert-md [part~="label"],ion-checkbox.select-option-has-rich-content.sc-ion-alert-md::part(label),ion-checkbox.select-option-has-rich-content.sc-ion-alert-md [part~="label"],.select-option-content.sc-ion-alert-md{-ms-flex:1;flex:1;white-space:normal}.select-option-start.sc-ion-alert-md>ion-avatar.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-avatar.sc-ion-alert-md{width:40px;height:40px}.select-option-start.sc-ion-alert-md>ion-icon.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-icon.sc-ion-alert-md{font-size:24px}.select-option-start.sc-ion-alert-md>ion-img.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>img.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>svg.sc-ion-alert-md,.select-option-start.sc-ion-alert-md>ion-thumbnail.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-img.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>img.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>svg.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>ion-thumbnail.sc-ion-alert-md{width:56px;height:56px}.select-option-start.sc-ion-alert-md>video.sc-ion-alert-md,.select-option-end.sc-ion-alert-md>video.sc-ion-alert-md{width:114px;height:56px}.sc-ion-alert-md-h{--min-width:250px;--width:auto;--min-height:auto;--height:auto;--max-height:90%;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;left:0;right:0;top:0;bottom:0;display:-ms-flexbox;display:flex;position:absolute;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;outline:none;font-family:var(--ion-font-family, inherit);contain:strict;-ms-touch-action:none;touch-action:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;z-index:1001}.overlay-hidden.sc-ion-alert-md-h{display:none}.alert-top.sc-ion-alert-md-h{padding-top:50px;-ms-flex-align:start;align-items:flex-start}.alert-wrapper.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;width:var(--width);min-width:var(--min-width);max-width:var(--max-width);height:var(--height);min-height:var(--min-height);max-height:var(--max-height);background:var(--background);contain:content;opacity:0;z-index:10}.alert-title.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-sub-title.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;font-weight:normal}.alert-message.sc-ion-alert-md,.alert-input-group.sc-ion-alert-md{-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-overflow-scrolling:touch;overflow-y:auto;overscroll-behavior-y:contain}.alert-checkbox-label.sc-ion-alert-md,.alert-radio-label.sc-ion-alert-md{overflow-wrap:anywhere}@media (any-pointer: coarse){.alert-checkbox-group.sc-ion-alert-md::-webkit-scrollbar,.alert-radio-group.sc-ion-alert-md::-webkit-scrollbar,.alert-message.sc-ion-alert-md::-webkit-scrollbar{display:none}}.alert-input.sc-ion-alert-md{padding-left:0;padding-right:0;padding-top:10px;padding-bottom:10px;width:100%;border:0;background:inherit;font:inherit;-webkit-box-sizing:border-box;box-sizing:border-box}.alert-button-group.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;width:100%}.alert-button-group-vertical.sc-ion-alert-md{-ms-flex-direction:column;flex-direction:column;-ms-flex-wrap:nowrap;flex-wrap:nowrap}.alert-button.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;display:block;border:0;font-size:0.875rem;line-height:1.25rem;z-index:0}.alert-button.ion-focused.sc-ion-alert-md,.alert-tappable.ion-focused.sc-ion-alert-md{background:var(--ion-color-step-100, var(--ion-background-color-step-100, #e6e6e6))}.alert-button-inner.sc-ion-alert-md{display:-ms-flexbox;display:flex;-ms-flex-flow:row nowrap;flex-flow:row nowrap;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:100%;height:100%;min-height:inherit}.radio-label-placement-start.sc-ion-alert-md,.checkbox-label-placement-start.sc-ion-alert-md{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.radio-label-placement-end.sc-ion-alert-md,.checkbox-label-placement-end.sc-ion-alert-md{-ms-flex-direction:row;flex-direction:row}.radio-justify-start.sc-ion-alert-md,.checkbox-justify-start.sc-ion-alert-md{-ms-flex-pack:start;justify-content:start}.radio-justify-end.sc-ion-alert-md,.checkbox-justify-end.sc-ion-alert-md{-ms-flex-pack:end;justify-content:end}.radio-justify-space-between.sc-ion-alert-md,.checkbox-justify-space-between.sc-ion-alert-md{-ms-flex-pack:justify;justify-content:space-between}.alert-input-disabled.sc-ion-alert-md,.alert-checkbox-button-disabled.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md,.alert-radio-button-disabled.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md{cursor:default;opacity:0.5;pointer-events:none}.alert-tappable.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:0;margin-bottom:0;padding-left:0;padding-right:0;padding-top:0;padding-bottom:0;display:-ms-flexbox;display:flex;width:100%;border:0;background:transparent;font-size:inherit;line-height:initial;text-align:start;-webkit-appearance:none;-moz-appearance:none;appearance:none;contain:content}.alert-button.sc-ion-alert-md,.alert-checkbox.sc-ion-alert-md,.alert-input.sc-ion-alert-md,.alert-radio.sc-ion-alert-md{outline:none}.alert-radio-icon.sc-ion-alert-md,.alert-checkbox-icon.sc-ion-alert-md,.alert-checkbox-inner.sc-ion-alert-md{-webkit-box-sizing:border-box;box-sizing:border-box}textarea.alert-input.sc-ion-alert-md{min-height:37px;resize:none}.sc-ion-alert-md-h{--background:var(--ion-overlay-background-color, var(--ion-background-color, #fff));--max-width:280px;--backdrop-opacity:var(--ion-backdrop-opacity, 0.32);font-size:0.875rem}.alert-wrapper.sc-ion-alert-md{border-radius:4px;-webkit-box-shadow:0 11px 15px -7px rgba(0, 0, 0, 0.2), 0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12);box-shadow:0 11px 15px -7px rgba(0, 0, 0, 0.2), 0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12)}.alert-head.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:24px;padding-inline-end:24px;padding-top:20px;padding-bottom:15px;text-align:start}.alert-title.sc-ion-alert-md{color:var(--ion-text-color, #000);font-size:1.25rem;font-weight:500}.alert-sub-title.sc-ion-alert-md{color:var(--ion-text-color, #000);font-size:1rem}.alert-message.sc-ion-alert-md,.alert-input-group.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:24px;padding-inline-end:24px;padding-top:20px;padding-bottom:20px;color:var(--ion-color-step-550, var(--ion-text-color-step-450, #737373))}.alert-message.sc-ion-alert-md{font-size:1rem}@media screen and (max-width: 767px){.alert-message.sc-ion-alert-md{max-height:266px}}.alert-message.sc-ion-alert-md:empty{padding-left:0;padding-right:0;padding-top:0;padding-bottom:0}.alert-head.sc-ion-alert-md+.alert-message.sc-ion-alert-md{padding-top:0}.alert-input.sc-ion-alert-md{margin-left:0;margin-right:0;margin-top:5px;margin-bottom:5px;border-bottom:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));color:var(--ion-text-color, #000)}.alert-input.sc-ion-alert-md::-webkit-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-moz-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md:-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-ms-input-placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::placeholder{color:var(--ion-placeholder-color, var(--ion-color-step-400, var(--ion-text-color-step-600, #999999)));font-family:inherit;font-weight:inherit}.alert-input.sc-ion-alert-md::-ms-clear{display:none}.alert-input.sc-ion-alert-md:focus{margin-bottom:4px;border-bottom:2px solid var(--ion-color-primary, #0054e9)}.alert-radio-group.sc-ion-alert-md,.alert-checkbox-group.sc-ion-alert-md{position:relative;border-top:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));border-bottom:1px solid var(--ion-color-step-150, var(--ion-background-color-step-150, #d9d9d9));overflow:auto}@media screen and (max-width: 767px){.alert-radio-group.sc-ion-alert-md,.alert-checkbox-group.sc-ion-alert-md{max-height:266px}}.alert-tappable.sc-ion-alert-md{position:relative;min-height:48px}.alert-radio-label.sc-ion-alert-md{padding-top:13px;padding-bottom:13px;max-width:calc(100% - 20px);color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));font-size:1rem}.radio-label-placement-end.sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{-webkit-padding-start:56px;padding-inline-start:56px;-webkit-padding-end:24px;padding-inline-end:24px}.radio-label-placement-start.sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:56px;padding-inline-end:56px}.alert-radio-icon.sc-ion-alert-md{top:0;border-radius:50%;display:block;position:relative;-ms-flex-negative:0;flex-shrink:0;width:20px;height:20px;border-width:2px;border-style:solid;border-color:var(--ion-color-step-550, var(--ion-background-color-step-550, #737373))}.radio-label-placement-end.sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{inset-inline-start:24px}.radio-label-placement-start.sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{inset-inline-end:24px}.alert-radio-inner.sc-ion-alert-md{top:3px;border-radius:50%;position:absolute;width:10px;height:10px;-webkit-transform:scale3d(0, 0, 0);transform:scale3d(0, 0, 0);-webkit-transition:-webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:-webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:transform 280ms cubic-bezier(0.4, 0, 0.2, 1);transition:transform 280ms cubic-bezier(0.4, 0, 0.2, 1), -webkit-transform 280ms cubic-bezier(0.4, 0, 0.2, 1);background-color:var(--ion-color-primary, #0054e9)}.alert-radio-inner.sc-ion-alert-md{inset-inline-start:3px}[aria-checked=true].sc-ion-alert-md .alert-radio-label.sc-ion-alert-md{color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626))}[aria-checked=true].sc-ion-alert-md .alert-radio-icon.sc-ion-alert-md{border-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-md .alert-radio-inner.sc-ion-alert-md{-webkit-transform:scale3d(1, 1, 1);transform:scale3d(1, 1, 1)}.alert-checkbox-label.sc-ion-alert-md{padding-top:13px;padding-bottom:13px;max-width:calc(100% - 16px);color:var(--ion-color-step-850, var(--ion-text-color-step-150, #262626));font-size:1rem}.checkbox-label-placement-end.sc-ion-alert-md .alert-checkbox-label.sc-ion-alert-md{-webkit-padding-start:56px;padding-inline-start:56px;-webkit-padding-end:24px;padding-inline-end:24px}.checkbox-label-placement-start.sc-ion-alert-md .alert-checkbox-label.sc-ion-alert-md{-webkit-padding-start:24px;padding-inline-start:24px;-webkit-padding-end:56px;padding-inline-end:56px}.alert-checkbox-icon.sc-ion-alert-md{top:0;border-radius:2px;position:relative;-ms-flex-negative:0;flex-shrink:0;width:16px;height:16px;border-width:2px;border-style:solid;border-color:var(--ion-color-step-550, var(--ion-background-color-step-550, #737373));contain:strict}.checkbox-label-placement-end.sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{inset-inline-start:24px}.checkbox-label-placement-start.sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{inset-inline-end:24px}[aria-checked=true].sc-ion-alert-md .alert-checkbox-icon.sc-ion-alert-md{border-color:var(--ion-color-primary, #0054e9);background-color:var(--ion-color-primary, #0054e9)}[aria-checked=true].sc-ion-alert-md .alert-checkbox-inner.sc-ion-alert-md{top:0;position:absolute;width:6px;height:10px;-webkit-transform:rotate(45deg);transform:rotate(45deg);border-width:2px;border-top-width:0;border-left-width:0;border-style:solid;border-color:var(--ion-color-primary-contrast, #fff)}[aria-checked=true].sc-ion-alert-md .alert-checkbox-inner.sc-ion-alert-md{inset-inline-start:3px}.alert-button-group.sc-ion-alert-md{-webkit-padding-start:8px;padding-inline-start:8px;-webkit-padding-end:8px;padding-inline-end:8px;padding-top:8px;padding-bottom:8px;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-wrap:wrap-reverse;flex-wrap:wrap-reverse;-ms-flex-pack:end;justify-content:flex-end}.alert-button.sc-ion-alert-md{border-radius:2px;-webkit-margin-start:0;margin-inline-start:0;-webkit-margin-end:8px;margin-inline-end:8px;margin-top:0;margin-bottom:0;-webkit-padding-start:10px;padding-inline-start:10px;-webkit-padding-end:10px;padding-inline-end:10px;padding-top:10px;padding-bottom:10px;position:relative;background-color:transparent;color:var(--ion-color-primary, #0054e9);font-weight:500;text-align:end;text-transform:uppercase;overflow:hidden}.alert-button-group.sc-ion-alert-md .alert-button-inner.sc-ion-alert-md{-ms-flex-pack:end;justify-content:flex-end}@media screen and (min-width: 768px){.sc-ion-alert-md-h{--max-width:min(100vw - 96px, 560px);--max-height:min(100vh - 96px, 560px)}}' };
  }
}, [34, "ion-alert", { overlayIndex: [2, "overlay-index"], delegate: [16], hasController: [4, "has-controller"], keyboardClose: [4, "keyboard-close"], enterAnimation: [16], leaveAnimation: [16], cssClass: [1, "css-class"], header: [1], subHeader: [1, "sub-header"], message: [1], buttons: [16], inputs: [1040], backdropDismiss: [4, "backdrop-dismiss"], translucent: [4], animated: [4], htmlAttributes: [16], isOpen: [4, "is-open"], trigger: [1], isButtonGroupWrapped: [32], present: [64], dismiss: [64], onDidDismiss: [64], onWillDismiss: [64] }, [[4, "keydown", "onKeydown"]], { isOpen: [{ onIsOpenChange: 0 }], trigger: [{ triggerChanged: 0 }], buttons: [{ buttonsChanged: 0 }], inputs: [{ inputsChanged: 0 }] }]);
var Y2 = (t2) => __spreadValues(__spreadValues({ "alert-input": true, "alert-input-disabled": (t2.attributes?.disabled ?? t2.disabled) || false }, r2(t2.cssClass)), r2(t2.attributes ? t2.attributes.class?.toString() : ""));
var M2 = (t2) => __spreadValues({ "alert-button": true, "ion-focusable": true, "ion-activatable": true, [`alert-button-role-${t2.role}`]: void 0 !== t2.role }, r2(t2.cssClass));
function S() {
  "undefined" != typeof customElements && ["ion-alert", "ion-backdrop", "ion-ripple-effect"].forEach(((t2) => {
    switch (t2) {
      case "ion-alert":
        customElements.get(re(t2)) || customElements.define(re(t2), R);
        break;
      case "ion-backdrop":
        customElements.get(re(t2)) || e2();
        break;
      case "ion-ripple-effect":
        customElements.get(re(t2)) || u();
    }
  }));
}

// node_modules/@ionic/core/components/ion-alert.js
var p = S;

// node_modules/@ionic/angular/dist/standalone/providers/alert-controller.js
var AlertController = class _AlertController extends OverlayBaseController {
  constructor() {
    super(T);
    p();
  }
  /** @nocollapse */
  static \u0275fac = function AlertController_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AlertController)();
  };
  /** @nocollapse */
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _AlertController,
    factory: _AlertController.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertController, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/seite3/seite3.page.ts
var _Seite3Page = class _Seite3Page {
  /**
   * Constructor für *Dependency Injection*.
   */
  constructor(alertCtrl) {
    this.alertCtrl = alertCtrl;
    this.frequenzband = "band_24";
    this.kanalbreite = "breite_20";
    this.anzahlStreams = "streams_1";
  }
  /**
   * Event-Handler für Button zur Durchführung der Berechnung.
   */
  onBerechnenButton() {
    let grunddatenrate = 0;
    let faktorKanalbreite = 0;
    let faktorStreams = 0;
    switch (this.kanalbreite) {
      case "breite_20":
        faktorKanalbreite = 1;
        break;
      case "breite_40":
        faktorKanalbreite = 2;
        break;
      case "breite_80":
        faktorKanalbreite = 4;
        break;
      case "breite_160":
        faktorKanalbreite = 8;
        break;
      default:
        this.zeigeDialog("Interner Fehler", `Unerwarteter Code "${this.kanalbreite}" f\xFCr Kanalbreite.`);
        return;
    }
    switch (this.frequenzband) {
      case "band_24":
        grunddatenrate = 144;
        if (faktorKanalbreite > 2) {
          this.zeigeDialog("Ung\xFCltige Eingabe", "Kanalbreiten gr\xF6\xDFer 40 MHz sind nur im 5 GHz-Band m\xF6glich.");
          return;
        }
        break;
      case "band_5":
        grunddatenrate = 150;
        break;
      default:
        this.zeigeDialog("Interner Fehler", `Unerwarteter Code "${this.frequenzband}" f\xFCr Frequenzband.`);
        return;
    }
    switch (this.anzahlStreams) {
      case "streams_1":
        faktorStreams = 1;
        break;
      case "streams_2":
        faktorStreams = 2;
        break;
      case "streams_3":
        faktorStreams = 3;
        break;
      case "streams_4":
        faktorStreams = 4;
        break;
      case "streams_5":
        faktorStreams = 5;
        break;
      case "streams_6":
        faktorStreams = 6;
        break;
      case "streams_7":
        faktorStreams = 7;
        break;
      case "streams_8":
        faktorStreams = 8;
        break;
      default:
        this.zeigeDialog("Interner Fehler", `Unerwarteter Code "${this.anzahlStreams}" f\xFCr Anzahl Streams.`);
        return;
    }
    const datenrate = grunddatenrate * faktorKanalbreite * faktorStreams;
    this.zeigeDialog("Ergebnis", `Maximale Datenrate (Brutto): ${datenrate} MBits/s`);
  }
  /**
   * Alert/Dialog anzeigen.
   *
   * @param title  Dialog-Titel, z.B. "Fehler" oder "Ungültige Eingabe".
   *
   * @param nachricht  Eigentlich Nachricht des Dialogs.
   */
  async zeigeDialog(titel, nachricht) {
    const meinAlert = await this.alertCtrl.create({
      header: titel,
      message: nachricht,
      buttons: ["Ok"]
    });
    await meinAlert.present();
  }
};
_Seite3Page.\u0275fac = function Seite3Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3Page)(\u0275\u0275directiveInject(AlertController));
};
_Seite3Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite3Page, selectors: [["app-seite3"]], standalone: false, decls: 56, vars: 5, consts: [[3, "translucent"], ["slot", "start"], [3, "fullscreen"], [1, "ion-padding"], [3, "ngModelChange", "ngModel"], ["value", "band_24"], ["value", "band_5"], ["value", "breite_20"], ["value", "breite_40"], ["value", "breite_80"], ["value", "breite_160"], ["value", "streams_1"], ["value", "streams_2"], ["value", "streams_3"], ["value", "streams_4"], ["value", "streams_5"], ["value", "streams_6"], ["value", "streams_7"], ["value", "streams_8"], ["expand", "block", 3, "click"]], template: function Seite3Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "Datenrate Wi-Fi 6 (802.11ax)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "p", 3);
    \u0275\u0275text(8, " Berechnung der maximalen Datenrate (Brutto) f\xFCr WLANs mit Wi-Fi 6 (802.11ax). ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "ion-list")(10, "ion-item")(11, "ion-label");
    \u0275\u0275text(12, "Frequenzbereich");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "ion-select", 4);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function Seite3Page_Template_ion_select_ngModelChange_13_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.frequenzband, $event) || (ctx.frequenzband = $event);
      return $event;
    });
    \u0275\u0275elementStart(14, "ion-select-option", 5);
    \u0275\u0275text(15, "2,4 GHz");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "ion-select-option", 6);
    \u0275\u0275text(17, "5 GHz");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "ion-item")(19, "ion-label");
    \u0275\u0275text(20, "Kanalbreite");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "ion-select", 4);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function Seite3Page_Template_ion_select_ngModelChange_21_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.kanalbreite, $event) || (ctx.kanalbreite = $event);
      return $event;
    });
    \u0275\u0275elementStart(22, "ion-select-option", 7);
    \u0275\u0275text(23, " 20 MHz");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "ion-select-option", 8);
    \u0275\u0275text(25, " 40 MHz");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "ion-select-option", 9);
    \u0275\u0275text(27, " 80 MHz");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "ion-select-option", 10);
    \u0275\u0275text(29, "160 MHz");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "ion-item")(31, "ion-label");
    \u0275\u0275text(32, "Anzahl Streams");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "ion-select", 4);
    \u0275\u0275controlCreate();
    \u0275\u0275twoWayListener("ngModelChange", function Seite3Page_Template_ion_select_ngModelChange_33_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.anzahlStreams, $event) || (ctx.anzahlStreams = $event);
      return $event;
    });
    \u0275\u0275elementStart(34, "ion-select-option", 11);
    \u0275\u0275text(35, "1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "ion-select-option", 12);
    \u0275\u0275text(37, "2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "ion-select-option", 13);
    \u0275\u0275text(39, "3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "ion-select-option", 14);
    \u0275\u0275text(41, "4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "ion-select-option", 15);
    \u0275\u0275text(43, "5");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "ion-select-option", 16);
    \u0275\u0275text(45, "6");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "ion-select-option", 17);
    \u0275\u0275text(47, "7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "ion-select-option", 18);
    \u0275\u0275text(49, "8");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275text(50, " \xA0 ");
    \u0275\u0275elementStart(51, "ion-button", 19);
    \u0275\u0275listener("click", function Seite3Page_Template_ion_button_click_51_listener() {
      return ctx.onBerechnenButton();
    });
    \u0275\u0275text(52, "Datenrate berechnen");
    \u0275\u0275elementEnd();
    \u0275\u0275text(53, " \xA0 ");
    \u0275\u0275elementStart(54, "p", 3);
    \u0275\u0275text(55, " Angezeigt wird die max. Brutto-Datenrate f\xFCr das gesamte Netz. Die Netto-Datenrate betr\xE4gt ungef\xE4hr 50% der Brutto-Datenrate. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(6);
    \u0275\u0275property("fullscreen", true);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx.frequenzband);
    \u0275\u0275control();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx.kanalbreite);
    \u0275\u0275control();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx.anzahlStreams);
    \u0275\u0275control();
  }
}, dependencies: [NgControlStatus, NgModel, IonButton, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonMenuButton, IonSelect, IonSelectOption, IonTitle, IonToolbar, SelectValueAccessorDirective], styles: ["\n/*# sourceMappingURL=seite3.page.css.map */"] });
var Seite3Page = _Seite3Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3Page, [{
    type: Component,
    args: [{ selector: "app-seite3", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>Datenrate Wi-Fi 6 (802.11ax)</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content [fullscreen]="true">\r\n\r\n  <p class="ion-padding">\r\n    Berechnung der maximalen Datenrate (Brutto) f\xFCr WLANs mit Wi-Fi 6 (802.11ax).\r\n  </p>\r\n\r\n  <ion-list>\r\n\r\n      <ion-item>\r\n          <ion-label>Frequenzbereich</ion-label>\r\n          <ion-select [(ngModel)]="frequenzband">\r\n            <ion-select-option value="band_24" >2,4 GHz</ion-select-option>\r\n            <ion-select-option value="band_5"  >5 GHz</ion-select-option>\r\n          </ion-select>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n          <ion-label>Kanalbreite</ion-label>\r\n          <ion-select [(ngModel)]="kanalbreite">\r\n            <ion-select-option value="breite_20"  > 20 MHz</ion-select-option>\r\n            <ion-select-option value="breite_40"  > 40 MHz</ion-select-option>\r\n            <ion-select-option value="breite_80"  > 80 MHz</ion-select-option>\r\n            <ion-select-option value="breite_160" >160 MHz</ion-select-option>\r\n          </ion-select>\r\n      </ion-item>\r\n\r\n      <ion-item>\r\n          <ion-label>Anzahl Streams</ion-label>\r\n          <ion-select [(ngModel)]="anzahlStreams">\r\n            <ion-select-option value="streams_1">1</ion-select-option>\r\n            <ion-select-option value="streams_2">2</ion-select-option>\r\n            <ion-select-option value="streams_3">3</ion-select-option>\r\n            <ion-select-option value="streams_4">4</ion-select-option>\r\n            <ion-select-option value="streams_5">5</ion-select-option>\r\n            <ion-select-option value="streams_6">6</ion-select-option>\r\n            <ion-select-option value="streams_7">7</ion-select-option>\r\n            <ion-select-option value="streams_8">8</ion-select-option>\r\n          </ion-select>\r\n      </ion-item>\r\n\r\n  </ion-list>\r\n\r\n  &nbsp;\r\n\r\n  <ion-button expand="block" (click)="onBerechnenButton()">Datenrate berechnen</ion-button>\r\n\r\n  &nbsp;\r\n\r\n  <p class="ion-padding">\r\n    Angezeigt wird die max. Brutto-Datenrate f\xFCr das gesamte Netz.\r\n    Die Netto-Datenrate betr\xE4gt ungef\xE4hr 50% der Brutto-Datenrate.\r\n  </p>\r\n\r\n</ion-content>\r\n', styles: ["/* src/app/seite3/seite3.page.scss */\n/*# sourceMappingURL=seite3.page.css.map */\n"] }]
  }], () => [{ type: AlertController }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite3Page, { className: "Seite3Page", filePath: "src/app/seite3/seite3.page.ts", lineNumber: 23 });
})();

// src/app/seite3/seite3-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite3Page
  }
];
var _Seite3PageRoutingModule = class _Seite3PageRoutingModule {
};
_Seite3PageRoutingModule.\u0275fac = function Seite3PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageRoutingModule)();
};
_Seite3PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageRoutingModule });
_Seite3PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite3PageRoutingModule = _Seite3PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite3/seite3.module.ts
var _Seite3PageModule = class _Seite3PageModule {
};
_Seite3PageModule.\u0275fac = function Seite3PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite3PageModule)();
};
_Seite3PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite3PageModule });
_Seite3PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite3PageRoutingModule
] });
var Seite3PageModule = _Seite3PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite3PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite3PageRoutingModule
      ],
      declarations: [Seite3Page]
    }]
  }], null, null);
})();
export {
  Seite3PageModule
};
//# debugId=e1bae5b2-c121-555c-89f5-483db057896f
//# sourceMappingURL=chunk-5HGGLVXW.js.map
