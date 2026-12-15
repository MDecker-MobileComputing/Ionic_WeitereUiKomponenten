import {
  BooleanValueAccessorDirective,
  CommonModule,
  Component,
  FormsModule,
  IonButtons,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonTitle,
  IonToggle,
  IonToolbar,
  IonicModule,
  NgControlStatus,
  NgModel,
  NgModule,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵstyleMap,
  ɵɵtext,
  ɵɵtextInterpolate,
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
import "./chunk-5CXVNNK5.js";
import "./chunk-3NIVOUTI.js";
import "./chunk-S3JUOECW.js";
import "./chunk-UKYOW4OC.js";
import "./chunk-OKRAT7ZC.js";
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
import "./chunk-PAXKX5KU.js";

// src/app/seite2/seite2.page.ts
var _Seite2Page = class _Seite2Page {
  constructor() {
    this.farbeHexCode = "";
    this.rotAn = false;
    this.gruenAn = true;
    this.blauAn = true;
  }
  /**
   * Event-Handler-Methode für Änderung Zustand einer der Toggle-Buttons.
   */
  onToggleGeandert() {
    this.erstelleFarbcode();
  }
  /**
   * Lifecycle-Methode, wird unmittelbar vor Anzeige der Seite aufgerufen; führt
   * Neuberechnung von Farbcode aus.
   */
  ionViewWillEnter() {
    this.erstelleFarbcode();
  }
  /**
    * Generiert einen Farbcode basierend auf den Werten der Eigenschaften `rotAn`, `gruenAn` und `blauAn`.
    * Der Farbcode wird der Eigenschaft 'farbeHexCode' zugewiesen.
    */
  erstelleFarbcode() {
    let farbcode = "#";
    if (this.rotAn) {
      farbcode += "FF";
    } else {
      farbcode += "00";
    }
    if (this.gruenAn) {
      farbcode += "FF";
    } else {
      farbcode += "00";
    }
    if (this.blauAn) {
      farbcode += "FF";
    } else {
      farbcode += "00";
    }
    this.farbeHexCode = farbcode;
  }
};
_Seite2Page.\u0275fac = function Seite2Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2Page)();
};
_Seite2Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite2Page, selectors: [["app-seite2"]], standalone: false, decls: 24, vars: 9, consts: [[3, "translucent"], ["slot", "start"], [3, "fullscreen"], ["slot", "start", "color", "danger", "name", "rot", 3, "ionChange", "ngModelChange", "ngModel"], ["slot", "start", "color", "success", "name", "gruen", 3, "ionChange", "ngModelChange", "ngModel"], ["slot", "start", "color", "primary", "name", "blau", 3, "ionChange", "ngModelChange", "ngModel"], ["id", "farb-anzeige-toolbar"], ["id", "hex-code-title"]], template: function Seite2Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "RGB-Farbwahl bin\xE4r");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-list")(8, "ion-item")(9, "ion-label");
    \u0275\u0275text(10, "Rot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "ion-toggle", 3);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ionChange", function Seite2Page_Template_ion_toggle_ionChange_11_listener() {
      return ctx.onToggleGeandert();
    });
    \u0275\u0275twoWayListener("ngModelChange", function Seite2Page_Template_ion_toggle_ngModelChange_11_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.rotAn, $event) || (ctx.rotAn = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "ion-item")(13, "ion-label");
    \u0275\u0275text(14, "Gr\xFCn");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "ion-toggle", 4);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ionChange", function Seite2Page_Template_ion_toggle_ionChange_15_listener() {
      return ctx.onToggleGeandert();
    });
    \u0275\u0275twoWayListener("ngModelChange", function Seite2Page_Template_ion_toggle_ngModelChange_15_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.gruenAn, $event) || (ctx.gruenAn = $event);
      return $event;
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "ion-item")(17, "ion-label");
    \u0275\u0275text(18, "Blau");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "ion-toggle", 5);
    \u0275\u0275controlCreate();
    \u0275\u0275listener("ionChange", function Seite2Page_Template_ion_toggle_ionChange_19_listener() {
      return ctx.onToggleGeandert();
    });
    \u0275\u0275twoWayListener("ngModelChange", function Seite2Page_Template_ion_toggle_ngModelChange_19_listener($event) {
      \u0275\u0275twoWayBindingSet(ctx.blauAn, $event) || (ctx.blauAn = $event);
      return $event;
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275text(20, " \xA0 ");
    \u0275\u0275elementStart(21, "ion-toolbar", 6)(22, "ion-title", 7);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(6);
    \u0275\u0275property("fullscreen", true);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx.rotAn);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.gruenAn);
    \u0275\u0275control();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx.blauAn);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275styleMap(\u0275\u0275interpolate1("--background:", ctx.farbeHexCode));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx.farbeHexCode);
  }
}, dependencies: [NgControlStatus, NgModel, IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonMenuButton, IonTitle, IonToggle, IonToolbar, BooleanValueAccessorDirective], styles: ["\n/*# sourceMappingURL=seite2.page.css.map */"] });
var Seite2Page = _Seite2Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2Page, [{
    type: Component,
    args: [{ selector: "app-seite2", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>RGB-Farbwahl bin\xE4r</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content [fullscreen]="true">\r\n\r\n  <ion-list>\r\n\r\n    <ion-item>\r\n      <ion-label>Rot</ion-label>\r\n      <ion-toggle slot="start" color="danger" name="rot" (ionChange)="onToggleGeandert()" [(ngModel)]="rotAn"></ion-toggle>\r\n    </ion-item>\r\n\r\n    <ion-item>\r\n      <ion-label>Gr\xFCn</ion-label>\r\n      <ion-toggle slot="start" color="success"name="gruen" (ionChange)="onToggleGeandert()" [(ngModel)]="gruenAn"></ion-toggle>\r\n    </ion-item>\r\n\r\n    <ion-item>\r\n      <ion-label>Blau</ion-label>\r\n      <ion-toggle slot="start" color="primary" name="blau" (ionChange)="onToggleGeandert()" [(ngModel)]="blauAn"></ion-toggle>\r\n    </ion-item>\r\n\r\n  </ion-list>\r\n\r\n  &nbsp;\r\n\r\n  <ion-toolbar id="farb-anzeige-toolbar" style="--background:{{farbeHexCode}}">\r\n\r\n    <ion-title id="hex-code-title">{{farbeHexCode}}</ion-title>\r\n\r\n  </ion-toolbar>\r\n\r\n</ion-content>\r\n', styles: ["/* src/app/seite2/seite2.page.scss */\n/*# sourceMappingURL=seite2.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite2Page, { className: "Seite2Page", filePath: "src/app/seite2/seite2.page.ts", lineNumber: 9 });
})();

// src/app/seite2/seite2-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite2Page
  }
];
var _Seite2PageRoutingModule = class _Seite2PageRoutingModule {
};
_Seite2PageRoutingModule.\u0275fac = function Seite2PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2PageRoutingModule)();
};
_Seite2PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite2PageRoutingModule });
_Seite2PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite2PageRoutingModule = _Seite2PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite2/seite2.module.ts
var _Seite2PageModule = class _Seite2PageModule {
};
_Seite2PageModule.\u0275fac = function Seite2PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite2PageModule)();
};
_Seite2PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite2PageModule });
_Seite2PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite2PageRoutingModule
] });
var Seite2PageModule = _Seite2PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite2PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite2PageRoutingModule
      ],
      declarations: [Seite2Page]
    }]
  }], null, null);
})();
export {
  Seite2PageModule
};
//# debugId=6a925ad5-2392-5b67-98fc-1922fca1aa09
//# sourceMappingURL=chunk-TVQLL4VU.js.map
