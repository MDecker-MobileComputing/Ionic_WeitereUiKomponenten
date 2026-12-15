import {
  CommonModule,
  Component,
  FormsModule,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonImg,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonicModule,
  NgModule,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵtext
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

// src/app/seite1/seite1.page.ts
var _Seite1Page = class _Seite1Page {
};
_Seite1Page.\u0275fac = function Seite1Page_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite1Page)();
};
_Seite1Page.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Seite1Page, selectors: [["app-seite1"]], standalone: false, decls: 32, vars: 2, consts: [[3, "translucent"], ["slot", "start"], [3, "fullscreen"], ["src", "./assets/bilder/schloss-karlsruhe.jpg"]], template: function Seite1Page_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-header", 0)(1, "ion-toolbar")(2, "ion-buttons", 1);
    \u0275\u0275element(3, "ion-menu-button");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ion-title");
    \u0275\u0275text(5, "K\xE4rtchen");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "ion-content", 2)(7, "ion-card");
    \u0275\u0275element(8, "ion-img", 3);
    \u0275\u0275elementStart(9, "ion-card-header")(10, "ion-card-title");
    \u0275\u0275text(11, "Karte mit Bild");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "ion-card-content");
    \u0275\u0275text(13, ' Das Bild zeigt das Schloss Karlsruhe (Quelle: pixabay.com, Bild 3257297 von User "maxmann"). ');
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "ion-card")(15, "ion-card-header")(16, "ion-card-subtitle");
    \u0275\u0275text(17, "Noch eine Karte");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "ion-card-title");
    \u0275\u0275text(19, "Karte mit Untertitel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "ion-card-content");
    \u0275\u0275text(21, " Diese Karte hat auch kein Bild, daf\xFCr aber einen Untertitel. Trotz seines Namens sollte der Untertitel oberhalb vom Haupttitel angezeigt werden. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "ion-card")(23, "ion-card-header")(24, "ion-card-title");
    \u0275\u0275text(25, "Karte mit zwei Abs\xE4tzen Text");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "ion-card-content")(27, "p");
    \u0275\u0275text(28, "Diese Karte hat auch kein Bild; auch einen Untertitel sucht man vergebens.");
    \u0275\u0275elementEnd();
    \u0275\u0275text(29, " \xA0 ");
    \u0275\u0275elementStart(30, "p");
    \u0275\u0275text(31, "Daf\xFCr ist der Text auf zwei Abs\xE4tze aufgeteilt, und zwischen den beiden S\xE4tzen ist noch eine Leerzeile.");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    \u0275\u0275property("translucent", true);
    \u0275\u0275advance(6);
    \u0275\u0275property("fullscreen", true);
  }
}, dependencies: [IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader, IonImg, IonMenuButton, IonTitle, IonToolbar], styles: ["\n/*# sourceMappingURL=seite1.page.css.map */"] });
var Seite1Page = _Seite1Page;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite1Page, [{
    type: Component,
    args: [{ selector: "app-seite1", standalone: false, template: '<ion-header [translucent]="true">\r\n  <ion-toolbar>\r\n    <ion-buttons slot="start">\r\n      <ion-menu-button></ion-menu-button>\r\n    </ion-buttons>\r\n    <ion-title>K\xE4rtchen</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content [fullscreen]="true">\r\n\r\n  <ion-card>\r\n    <ion-img src="./assets/bilder/schloss-karlsruhe.jpg"></ion-img>\r\n    <ion-card-header>\r\n      <ion-card-title>Karte mit Bild</ion-card-title>\r\n    </ion-card-header>\r\n    <ion-card-content>\r\n      Das Bild zeigt das Schloss Karlsruhe\r\n      (Quelle: pixabay.com, Bild 3257297 von User "maxmann").\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-subtitle>Noch eine Karte</ion-card-subtitle>\r\n      <ion-card-title>Karte mit Untertitel</ion-card-title>\r\n    </ion-card-header>\r\n    <ion-card-content>\r\n      Diese Karte hat auch kein Bild, daf\xFCr aber einen Untertitel.\r\n      Trotz seines Namens sollte der Untertitel oberhalb vom Haupttitel angezeigt werden.\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n  <ion-card>\r\n    <ion-card-header>\r\n      <ion-card-title>Karte mit zwei Abs\xE4tzen Text</ion-card-title>\r\n    </ion-card-header>\r\n    <ion-card-content>\r\n      <p>Diese Karte hat auch kein Bild; auch einen Untertitel sucht man vergebens.</p>\r\n      &nbsp;\r\n      <p>Daf\xFCr ist der Text auf zwei Abs\xE4tze aufgeteilt, und zwischen den beiden S\xE4tzen\r\n         ist noch eine Leerzeile.</p>\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n</ion-content>\r\n', styles: ["/* src/app/seite1/seite1.page.scss */\n/*# sourceMappingURL=seite1.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Seite1Page, { className: "Seite1Page", filePath: "src/app/seite1/seite1.page.ts", lineNumber: 9 });
})();

// src/app/seite1/seite1-routing.module.ts
var routes = [
  {
    path: "",
    component: Seite1Page
  }
];
var _Seite1PageRoutingModule = class _Seite1PageRoutingModule {
};
_Seite1PageRoutingModule.\u0275fac = function Seite1PageRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite1PageRoutingModule)();
};
_Seite1PageRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite1PageRoutingModule });
_Seite1PageRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
var Seite1PageRoutingModule = _Seite1PageRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite1PageRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/seite1/seite1.module.ts
var _Seite1PageModule = class _Seite1PageModule {
};
_Seite1PageModule.\u0275fac = function Seite1PageModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _Seite1PageModule)();
};
_Seite1PageModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _Seite1PageModule });
_Seite1PageModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
  CommonModule,
  FormsModule,
  IonicModule,
  Seite1PageRoutingModule
] });
var Seite1PageModule = _Seite1PageModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Seite1PageModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        Seite1PageRoutingModule
      ],
      declarations: [Seite1Page]
    }]
  }], null, null);
})();
export {
  Seite1PageModule
};
//# debugId=f0ebeebd-3bcd-57eb-bb62-fd66dd21ca3d
//# sourceMappingURL=chunk-HPY4OZ2P.js.map
