import {
  BrowserModule,
  Component,
  IonApp,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonSplitPane,
  IonicModule,
  IonicRouteStrategy,
  NgModule,
  PreloadAllModules,
  RouteReuseStrategy,
  RouterLink,
  RouterLinkActive,
  RouterLinkDelegateDirective,
  RouterModule,
  platformBrowser,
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
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵtext,
  ɵɵtextInterpolate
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

// src/app/app.component.ts
var _c0 = (a0) => [a0];
function AppComponent_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-menu-toggle", 3)(1, "ion-item", 5);
    \u0275\u0275element(2, "ion-icon", 6);
    \u0275\u0275elementStart(3, "ion-label");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(4, _c0, p_r1.url));
    \u0275\u0275advance();
    \u0275\u0275property("ios", p_r1.icon + "-outline")("md", p_r1.icon + "-sharp");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r1.title);
  }
}
var _AppComponent = class _AppComponent {
  constructor() {
    this.appPages = [
      { title: "Seite 1: K\xE4rtchen", url: "/seite1", icon: "images" },
      { title: "Seite 2: Kippschalter", url: "/seite2", icon: "toggle" },
      { title: "Seite 3: ComboBox", url: "/seite3", icon: "wifi" }
    ];
  }
};
_AppComponent.\u0275fac = function AppComponent_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppComponent)();
};
_AppComponent.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: false, decls: 10, vars: 0, consts: [["contentId", "main-content"], ["contentId", "main-content", "type", "overlay"], ["id", "inbox-list"], ["auto-hide", "false"], ["id", "main-content"], ["routerDirection", "root", "lines", "none", "detail", "false", "routerLinkActive", "selected", 3, "routerLink"], ["aria-hidden", "true", "slot", "start", 3, "ios", "md"]], template: function AppComponent_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ion-app")(1, "ion-split-pane", 0)(2, "ion-menu", 1)(3, "ion-content")(4, "ion-list", 2)(5, "ion-list-header");
    \u0275\u0275text(6, "UI-Elemente");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(7, AppComponent_For_8_Template, 5, 6, "ion-menu-toggle", 3, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275element(9, "ion-router-outlet", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx.appPages);
  }
}, dependencies: [IonApp, IonContent, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonMenu, IonMenuToggle, IonSplitPane, IonRouterOutlet, RouterLinkDelegateDirective, RouterLink, RouterLinkActive], styles: ["\nion-menu[_ngcontent-%COMP%]   ion-content[_ngcontent-%COMP%] {\n  --%NS%background: var(--%NS%ion-item-background, var(--%NS%ion-background-color, #fff));\n}\nion-menu.md[_ngcontent-%COMP%]   ion-content[_ngcontent-%COMP%] {\n  --%NS%padding-start: 8px;\n  --%NS%padding-end: 8px;\n  --%NS%padding-top: 20px;\n  --%NS%padding-bottom: 20px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list[_ngcontent-%COMP%] {\n  padding: 20px 0;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  margin-bottom: 30px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%], \nion-menu.md[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  padding-left: 10px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list#inbox-list[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--%NS%ion-background-color-step-150, #d7d8da);\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list#inbox-list[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 600;\n  min-height: 20px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-list#labels-list[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%] {\n  font-size: 16px;\n  margin-bottom: 18px;\n  color: #757575;\n  min-height: 26px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%] {\n  --%NS%padding-start: 10px;\n  --%NS%padding-end: 10px;\n  border-radius: 4px;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item.selected[_ngcontent-%COMP%] {\n  --%NS%background: rgba(var(--%NS%ion-color-primary-rgb), 0.14);\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item.selected[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ion-color-primary);\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: #616e7e;\n}\nion-menu.md[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-content[_ngcontent-%COMP%] {\n  --%NS%padding-bottom: 20px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-list[_ngcontent-%COMP%] {\n  padding: 20px 0 0 0;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  line-height: 24px;\n  margin-bottom: 20px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%] {\n  --%NS%padding-start: 16px;\n  --%NS%padding-end: 16px;\n  --%NS%min-height: 50px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-item.selected[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  color: var(--%NS%ion-color-primary);\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  color: #73849a;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-list#labels-list[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-list-header[_ngcontent-%COMP%], \nion-menu.ios[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  padding-left: 16px;\n  padding-right: 16px;\n}\nion-menu.ios[_ngcontent-%COMP%]   ion-note[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n}\nion-note[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 16px;\n  color: var(--%NS%ion-color-medium-shade);\n}\nion-item.selected[_ngcontent-%COMP%] {\n  --%NS%color: var(--%NS%ion-color-primary);\n}\n/*# sourceMappingURL=app.component.css.map */"] });
var AppComponent = _AppComponent;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: false, template: `<ion-app>\r
  <ion-split-pane contentId="main-content">\r
    <ion-menu contentId="main-content" type="overlay">\r
      <ion-content>\r
        <ion-list id="inbox-list">\r
          <ion-list-header>UI-Elemente</ion-list-header>\r
\r
          @for (p of appPages; track p; let i = $index) {\r
            <ion-menu-toggle auto-hide="false">\r
              <ion-item routerDirection="root" [routerLink]="[p.url]" lines="none" detail="false" routerLinkActive="selected">\r
                <ion-icon aria-hidden="true" slot="start" [ios]="p.icon + '-outline'" [md]="p.icon + '-sharp'"></ion-icon>\r
                <ion-label>{{ p.title }}</ion-label>\r
              </ion-item>\r
            </ion-menu-toggle>\r
          }\r
        </ion-list>\r
\r
      </ion-content>\r
    </ion-menu>\r
    <ion-router-outlet id="main-content"></ion-router-outlet>\r
  </ion-split-pane>\r
</ion-app>\r
`, styles: ["/* src/app/app.component.scss */\nion-menu ion-content {\n  --background: var(--ion-item-background, var(--ion-background-color, #fff));\n}\nion-menu.md ion-content {\n  --padding-start: 8px;\n  --padding-end: 8px;\n  --padding-top: 20px;\n  --padding-bottom: 20px;\n}\nion-menu.md ion-list {\n  padding: 20px 0;\n}\nion-menu.md ion-note {\n  margin-bottom: 30px;\n}\nion-menu.md ion-list-header,\nion-menu.md ion-note {\n  padding-left: 10px;\n}\nion-menu.md ion-list#inbox-list {\n  border-bottom: 1px solid var(--ion-background-color-step-150, #d7d8da);\n}\nion-menu.md ion-list#inbox-list ion-list-header {\n  font-size: 22px;\n  font-weight: 600;\n  min-height: 20px;\n}\nion-menu.md ion-list#labels-list ion-list-header {\n  font-size: 16px;\n  margin-bottom: 18px;\n  color: #757575;\n  min-height: 26px;\n}\nion-menu.md ion-item {\n  --padding-start: 10px;\n  --padding-end: 10px;\n  border-radius: 4px;\n}\nion-menu.md ion-item.selected {\n  --background: rgba(var(--ion-color-primary-rgb), 0.14);\n}\nion-menu.md ion-item.selected ion-icon {\n  color: var(--ion-color-primary);\n}\nion-menu.md ion-item ion-icon {\n  color: #616e7e;\n}\nion-menu.md ion-item ion-label {\n  font-weight: 500;\n}\nion-menu.ios ion-content {\n  --padding-bottom: 20px;\n}\nion-menu.ios ion-list {\n  padding: 20px 0 0 0;\n}\nion-menu.ios ion-note {\n  line-height: 24px;\n  margin-bottom: 20px;\n}\nion-menu.ios ion-item {\n  --padding-start: 16px;\n  --padding-end: 16px;\n  --min-height: 50px;\n}\nion-menu.ios ion-item.selected ion-icon {\n  color: var(--ion-color-primary);\n}\nion-menu.ios ion-item ion-icon {\n  font-size: 24px;\n  color: #73849a;\n}\nion-menu.ios ion-list#labels-list ion-list-header {\n  margin-bottom: 8px;\n}\nion-menu.ios ion-list-header,\nion-menu.ios ion-note {\n  padding-left: 16px;\n  padding-right: 16px;\n}\nion-menu.ios ion-note {\n  margin-bottom: 8px;\n}\nion-note {\n  display: inline-block;\n  font-size: 16px;\n  color: var(--ion-color-medium-shade);\n}\nion-item.selected {\n  --color: var(--ion-color-primary);\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 8 });
})();

// src/app/app-routing.module.ts
var routes = [
  {
    path: "",
    redirectTo: "seite1",
    pathMatch: "full"
  },
  {
    path: "seite1",
    loadChildren: () => import("./chunk-HPY4OZ2P.js").then((m) => m.Seite1PageModule)
  },
  {
    path: "seite2",
    loadChildren: () => import("./chunk-TVQLL4VU.js").then((m) => m.Seite2PageModule)
  },
  {
    path: "seite3",
    loadChildren: () => import("./chunk-5HGGLVXW.js").then((m) => m.Seite3PageModule)
  }
];
var _AppRoutingModule = class _AppRoutingModule {
};
_AppRoutingModule.\u0275fac = function AppRoutingModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppRoutingModule)();
};
_AppRoutingModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppRoutingModule });
_AppRoutingModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, bindToComponentInputs: true }), RouterModule] });
var AppRoutingModule = _AppRoutingModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [
        RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules, bindToComponentInputs: true })
      ],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/app.module.ts
var _AppModule = class _AppModule {
};
_AppModule.\u0275fac = function AppModule_Factory(__ngFactoryType__) {
  return new (__ngFactoryType__ || _AppModule)();
};
_AppModule.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppModule, bootstrap: [AppComponent] });
_AppModule.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
  { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
], imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule] });
var AppModule = _AppModule;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppModule, [{
    type: NgModule,
    args: [{
      declarations: [AppComponent],
      imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule],
      providers: [
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
      ],
      bootstrap: [AppComponent]
    }]
  }], null, null);
})();

// src/main.ts
platformBrowser().bootstrapModule(AppModule).catch((err) => console.log(err));
//# debugId=c05f606a-ff3c-595b-bf37-ac4149e8eea3
//# sourceMappingURL=main.js.map
