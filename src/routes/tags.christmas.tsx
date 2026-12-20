import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { Fragment, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/game.color-bouncing-balls.css?raw";

export const Route = createFileRoute("/tags/christmas")({
  head: () => ({
    meta: [
      { title: "Free Christmas Games 🎄 Play Online, No Download | HahaGames" },
      { name: "description", content: "Play 32 free Christmas games online: Snow Rider 3D, Moto Traffic Rider and more. No download, no sign-up, in your browser." },
      { property: "og:title", content: "Free Christmas Games 🎄 Play Online, No Download | HahaGames" },
      { property: "og:description", content: "Play 32 free Christmas games online: Snow Rider 3D, Moto Traffic Rider and more. No download, no sign-up, in your browser." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "dir": "ltr", "lang": "en" }, body: { "className": "wgd", "data-site-import-popup-incomplete": "document-menu-ownership", "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  const [activeSlide0, setActiveSlide0] = useState(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const privacyTriggerRef = useRef<HTMLButtonElement>(null);
  const privacyDialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!privacyOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    privacyDialogRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPrivacyOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      privacyTriggerRef.current?.focus();
    };
  }, [privacyOpen]);

  const optOut = () => {
    window.localStorage.setItem("hahagames-opt-out", "true");
    setPrivacyOpen(false);
  };
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  const carouselContent0 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<a className="LandingTemplate_skipLink__EC_xi" href="#main-content">Skip to games</a>
<header className="Header_container__B7_rr">
  <div className="Header_brand__MZaII">
    <button className="Header_railToggle___M8w_" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">
      <svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}>
        <path d="M3 5h18M3 19h18" />
        <g className="Header_turn__d8hrN">
          <path d="M3 12h8" />
          <path className="Header_pointer__gOtA6" d="M14.5 8.6 20 12l-5.5 3.4z" />
        </g>
      </svg>
    </button>
    <a href="/">
      <div className="Logo_logo__H5Fps">
        <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
        <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
        <span className="Logo_hats___CszJ" style={{ width: "99px", height: "48px" }} aria-hidden="true">
          <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT" data-season-only="halloween">
            <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
              </g>
              <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
              <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
              <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
            </svg>
          </span>
          <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N" data-season-only="christmas">
            <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                <circle cx="21.2" cy="8.6" r="2.3" />
              </g>
              <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
              <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
              <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
            </svg>
          </span>
          <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX" data-season-only="winter">
            <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                <circle cx="12" cy="3.6" r="2.7" />
              </g>
              <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
              <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
              <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
              <path className="Logo_hatRib__1odDC" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
              <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
            </svg>
          </span>
        </span>
      </div>
    </a>
  </div>
  <form className="HeaderSearchField_search__UTzvi" role="search">
    <button className="HeaderSearchField_submit__eEBaS" type="submit" tabIndex={-1} aria-label="Search">
      <svg className="HeaderSearchField_decorator__9a0x_" width="17" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g clipPath="url(#search-new_svg__a)">
          <path d="m14.946 14.118-1.92-1.917a6.715 6.715 0 0 0 1.615-4.375 6.749 6.749 0 0 0-6.742-6.742 6.75 6.75 0 0 0-6.743 6.742A6.75 6.75 0 0 0 7.9 14.569c1.51 0 2.906-.5 4.03-1.34l1.957 1.95a.75.75 0 0 0 1.06-1.061ZM2.656 7.826A5.248 5.248 0 0 1 7.9 2.584a5.248 5.248 0 0 1 5.242 5.242 5.249 5.249 0 0 1-5.242 5.243 5.249 5.249 0 0 1-5.243-5.243Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
        </g>
        <defs>
          <clipPath id="search-new_svg__a">
            <path fill="currentColor" transform="translate(.072)" d="M0 0h16v16H0z" />
          </clipPath>
        </defs>
      </svg>
    </button>
    <div className="HeaderSearchField_loaderWrapper__7hiLU" aria-hidden="true">
      <div className="HeaderSearchField_loader__gR_3E" />
    </div>
    <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" {...({ enterkeyhint: "search" } as any)} />
    <span className={"\x73r-only"} role="status" aria-live="polite" />
  </form>
  <div className="Header_actions__r1_pF">
    <div className="ThemeSwitcher_container__v6mmi ThemeSwitcher_changeAnimation__jQppy">
      <button className="ThemeSwitcher_buttons__zP0mj" aria-label="Switch to dark mode">
        <div className="ThemeSwitcher_icon__ZZcQd">
          <svg className="ThemeSwitcher_fill__YwZxt" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 15A7.25 7.25 0 0 1 1 7.75c0-2.937 1.688-5.571 4.3-6.708a.5.5 0 0 1 .658.658c-.3.688-.458 1.57-.458 2.55a6.257 6.257 0 0 0 6.25 6.25c.98 0 1.862-.158 2.55-.458a.5.5 0 0 1 .658.658c-1.137 2.613-3.77 4.3-6.708 4.3Z" fill="currentColor" />
          </svg>
          <svg className="ThemeSwitcher_outline__G8JOe" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 4.25c0-.957.14-1.925.5-2.75-2.388 1.04-4 3.479-4 6.25a6.75 6.75 0 0 0 6.75 6.75c2.771 0 5.21-1.612 6.25-4-.825.36-1.793.5-2.75.5A6.75 6.75 0 0 1 5 4.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="ThemeSwitcher_icon__ZZcQd ThemeSwitcher_active__XGREH">
          <svg className="ThemeSwitcher_fill__YwZxt" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#sunny_svg__a)">
              <path d="M8 3.688A.688.688 0 0 1 7.312 3V1.5a.688.688 0 1 1 1.375 0V3A.688.688 0 0 1 8 3.688Zm0 11.5a.687.687 0 0 1-.688-.688V13a.687.687 0 0 1 1.375 0v1.5a.687.687 0 0 1-.687.688Zm3.536-10.036a.687.687 0 0 1-.487-1.174l1.061-1.06a.688.688 0 0 1 .972.972l-1.06 1.06a.686.686 0 0 1-.486.202Zm-8.132 8.132a.688.688 0 0 1-.486-1.174l1.06-1.06a.688.688 0 1 1 .973.972l-1.061 1.06a.685.685 0 0 1-.486.202ZM14.5 8.687H13a.687.687 0 0 1 0-1.374h1.5a.687.687 0 0 1 0 1.375Zm-11.5 0H1.5a.688.688 0 1 1 0-1.374H3a.688.688 0 0 1 0 1.375Zm9.596 4.597a.687.687 0 0 1-.486-.202l-1.06-1.06a.687.687 0 0 1 .972-.973l1.06 1.061a.687.687 0 0 1-.486 1.174ZM4.464 5.152a.684.684 0 0 1-.486-.201L2.918 3.89a.687.687 0 0 1 .972-.972l1.06 1.06a.688.688 0 0 1-.486 1.174ZM8 11.187a3.187 3.187 0 1 1 0-6.374 3.187 3.187 0 0 1 0 6.375Z" fill="currentColor" />
            </g>
            <defs>
              <clipPath id="sunny_svg__a">
                <path fill="#fff" d="M0 0h16v16H0z" />
              </clipPath>
            </defs>
          </svg>
          <svg className="ThemeSwitcher_outline__G8JOe" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 1.5V3m0 10v1.5m4.596-11.096-1.06 1.06m-7.072 7.072-1.06 1.06M14.5 8H13M3 8H1.5m11.096 4.596-1.06-1.06M4.464 4.464l-1.06-1.06M8 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeMiterlimit="10" strokeLinecap="round" />
          </svg>
        </div>
      </button>
    </div>
  </div>
</header>
<div className="LandingTemplate_mainContent__12PQq">
  <div className="Menu_container__ba_5p" id="site-nav">
    <div className="Menu_menuHeader__OGFAb">
      <div className="Menu_topHeader__GJN4H">
        <button className="Menu_back__7i6va" aria-label="Close menu">
          <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
    <div className="Menu_itemContainer__gpEeP">
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Home" data-text="Home" href="/" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5fb17ed147fb1c1a-9de6b9e8cf5a2ad642ba3fe4c5d6e76a.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Home</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="History" data-text="History" href="/history" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/71f2487bae576ce1-b16dd991bb559e06197adea37c2bc891.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">History</p>
        </div>
      </a>
      <button className="MenuItem_container__29P70" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 3) % 3); }}>
        <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/a8647cae5af44711-4e049723499dc27a356ef4bf52bbb9de.png\")" } as CSSProperties} />
        <p className="MenuItem_itemName__h_AF5">Random</p>
      </button>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="halloween">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Halloween" data-text="Halloween" href="/tags/halloween" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Halloween</p>
          </div>
        </a>
      </div>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="christmas">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Christmas" data-text="Christmas" href="/tags/christmas" target="_self">
          <div className="MenuItem_container__29P70 MenuItem_active__69OKb activeMenuItem">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/af1d613764746acd-bc5e5136732fa4733b78ade697306101.png\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Christmas</p>
          </div>
        </a>
      </div>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="winter">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Winter" data-text="Winter" href="/tags/winter" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Winter</p>
          </div>
        </a>
      </div>
      <div className="Divider_divider__wn2K3" />
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label=".IO" data-text=".IO" href="/categories/io" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/ad20e919b2c1dd27-69fc239523f8ea0fe69a1c27e9ccc134.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">.IO</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Action" data-text="Action" href="/categories/action" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/398050cba9adc83b-6ddabeba7c32fbc5101547ebd6b4d130.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Action</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Adventure" data-text="Adventure" href="/categories/adventure" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5cd4ac8fb080c5d0-7b5fd3f3ed65590385f942e53729da55.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Adventure</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Arcade" data-text="Arcade" href="/categories/arcade" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/168572d1f05af6c4-1ef8ab50cce6a34f42aead35b4bc8436.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Arcade</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Beauty" data-text="Beauty" href="/categories/beauty" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b290e0c160bfc337-76624a1463b42d1bed5a516199dfa76a.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Beauty</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Casual" data-text="Casual" href="/categories/casual" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/803c7b53fdd83bc5-b8dd0af9f85a2c0b4f4d43d00d7cdc9e.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Casual</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Clicker" data-text="Clicker" href="/categories/clicker" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/11e6718dc5b8b547-dfa759c8a5830bafa333a33f6763b83e.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Clicker</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Driving" data-text="Driving" href="/categories/driving" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b8248c77b2a79944-bd631e72c9179c17f1fbfc2e65953b60.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Driving</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/f4e261c1342e1b63-cfeb122755144c6bcb2a19bbabc363bc.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Puzzle</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Shooting" data-text="Shooting" href="/categories/shooting" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/12b34440a1242864-870079cb912b25d2ca46961530d68052.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Shooting</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Sports" data-text="Sports" href="/categories/sports" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/fbc95cd489286435-f4a2e0567c2da33e43d2d31b0ec8cf92.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Sports</p>
        </div>
      </a>
      <div className="Divider_divider__wn2K3" />
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Unblocked" data-text="Unblocked" href="/tags/unblocked" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/bc427122ba284be9-f6c102f0d9c16cc44403bce6535447f3.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Unblocked</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Tags" data-text="Tags" href="/tags" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/4f48222ae3d164b7-64b08b0d312e535d49c6037c5ca22e3b.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Tags</p>
        </div>
      </a>
    </div>
  </div>
  <main className="LandingTemplate_main__vPBHt LandingTemplate_fullHeight__SqU5o" id="main-content" tabIndex={-1}>
    <div>
      <div>
        <h1>Christmas games</h1>
      </div>
      <nav aria-label="Related tags">
        <ul className={isMobile ? "RelatedTags_list__bSMFR RelatedTags_fadeForward__nvj_Z" : "RelatedTags_list__bSMFR"}>
          <li>
            <a href="/tags/snow"><span aria-hidden="true">❄️</span>Snow</a>
          </li>
          <li>
            <a href="/tags/racing"><span aria-hidden="true">🏁</span>Racing</a>
          </li>
          <li>
            <a href="/tags/makeup"><span aria-hidden="true">💄</span>Makeup</a>
          </li>
          <li>
            <a href="/tags/coloring"><span aria-hidden="true">🖍️</span>Coloring</a>
          </li>
          <li>
            <a href="/tags/platform"><span aria-hidden="true">🍄</span>Platform</a>
          </li>
          <li>
            <a href="/tags/avoid"><span aria-hidden="true">💨</span>Avoid</a>
          </li>
          <li>
            <a href="/tags/drawing"><span aria-hidden="true">✏️</span>Drawing</a>
          </li>
          <li>
            <a href="/tags/art"><span aria-hidden="true">🎨</span>Art</a>
          </li>
          <li>
            <a href="/tags/running"><span aria-hidden="true">🏃</span>Running</a>
          </li>
          <li>
            <a href="/tags/parkour"><span aria-hidden="true">🧗</span>Parkour</a>
          </li>
          <li>
            <a href="/tags/obby"><span aria-hidden="true">🚧</span>Obby</a>
          </li>
          <li>
            <a href="/tags/match-3"><span aria-hidden="true">💎</span>Match 3</a>
          </li>
        </ul>
      </nav>
      <div>
        <div>
          <div className="GameCard_container__UNh_d GameCard_large__Ia2xu">
            <a className="GameCard_link__t5f9a" href="/game/snow-rider-3d">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Snow Rider 3D" fetchPriority="high" loading="eager" decoding="async" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" srcSet="/site-assets/94577dcbbceb4309.webp 160w, /site-assets/94577dcbbceb4309.webp 240w, /site-assets/94577dcbbceb4309.webp 320w, /site-assets/94577dcbbceb4309.webp 328w, /site-assets/b3c4e53ce08f8b2f.webp 492w, /site-assets/d50ce5b1112a15eb.webp 656w, /site-assets/d50ce5b1112a15eb.webp 1200w, /site-assets/d50ce5b1112a15eb.webp 1920w, /site-assets/d50ce5b1112a15eb.webp 2048w, /site-assets/d50ce5b1112a15eb.webp 3840w" src="/site-assets/d50ce5b1112a15eb.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Snow Rider 3D</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Action</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/moto-traffic-rider">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Moto Traffic Rider" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/8efafd5493b40661.webp 160w, /site-assets/ac733d565474915a.webp 240w, /site-assets/60e35057503530d0.webp 320w, /site-assets/60e35057503530d0.webp 328w, /site-assets/60e35057503530d0.webp 492w, /site-assets/60e35057503530d0.webp 656w, /site-assets/60e35057503530d0.webp 1200w, /site-assets/60e35057503530d0.webp 1920w, /site-assets/60e35057503530d0.webp 2048w, /site-assets/60e35057503530d0.webp 3840w" src="/site-assets/60e35057503530d0.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Moto Traffic Rider</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/christmas-bridge-runner">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Christmas Bridge Runner" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/faff7e1850661925.webp 160w, /site-assets/b649b5a18b82cf3b.webp 240w, /site-assets/444021a4dd3dc088.webp 320w, /site-assets/444021a4dd3dc088.webp 328w, /site-assets/444021a4dd3dc088.webp 492w, /site-assets/444021a4dd3dc088.webp 656w, /site-assets/444021a4dd3dc088.webp 1200w, /site-assets/444021a4dd3dc088.webp 1920w, /site-assets/444021a4dd3dc088.webp 2048w, /site-assets/444021a4dd3dc088.webp 3840w" src="/site-assets/444021a4dd3dc088.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Christmas Bridge Runner</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/santa-parkour">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Santa Parkour" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/317f0df797087920.webp 160w, /site-assets/b5bcdf08ee42ffe7.webp 240w, /site-assets/d494ff9edf040fd9.webp 320w, /site-assets/d494ff9edf040fd9.webp 328w, /site-assets/d494ff9edf040fd9.webp 492w, /site-assets/d494ff9edf040fd9.webp 656w, /site-assets/d494ff9edf040fd9.webp 1200w, /site-assets/d494ff9edf040fd9.webp 1920w, /site-assets/d494ff9edf040fd9.webp 2048w, /site-assets/d494ff9edf040fd9.webp 3840w" src="/site-assets/d494ff9edf040fd9.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Santa Parkour</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Action</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/santa-haircut">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Santa Haircut" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/f70a55c37bfc61a3.webp 160w, /site-assets/5f216379bf9fa47c.webp 240w, /site-assets/65f90c578661a3cb.webp 320w, /site-assets/65f90c578661a3cb.webp 328w, /site-assets/65f90c578661a3cb.webp 492w, /site-assets/65f90c578661a3cb.webp 656w, /site-assets/65f90c578661a3cb.webp 1200w, /site-assets/65f90c578661a3cb.webp 1920w, /site-assets/65f90c578661a3cb.webp 2048w, /site-assets/65f90c578661a3cb.webp 3840w" src="/site-assets/65f90c578661a3cb.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Santa Haircut</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Beauty</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GameCard_large__Ia2xu">
            <a className="GameCard_link__t5f9a" href="/game/escape-road-winter">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Escape Road Winter" loading="eager" decoding="async" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" srcSet="/site-assets/442300562b520916.webp 160w, /site-assets/442300562b520916.webp 240w, /site-assets/442300562b520916.webp 320w, /site-assets/442300562b520916.webp 328w, /site-assets/738f5198215b91d5.webp 492w, /site-assets/81d1f221b753906b.webp 656w, /site-assets/81d1f221b753906b.webp 1200w, /site-assets/81d1f221b753906b.webp 1920w, /site-assets/81d1f221b753906b.webp 2048w, /site-assets/81d1f221b753906b.webp 3840w" src="/site-assets/81d1f221b753906b.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Escape Road Winter</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/incredibox-cool-as-ice">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Incredibox: Cool as Ice" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/65b2faaa8890199a.webp 160w, /site-assets/5d545e02177880f5.webp 240w, /site-assets/4546105b88c97a12.webp 320w, /site-assets/4546105b88c97a12.webp 328w, /site-assets/4546105b88c97a12.webp 492w, /site-assets/4546105b88c97a12.webp 656w, /site-assets/4546105b88c97a12.webp 1200w, /site-assets/4546105b88c97a12.webp 1920w, /site-assets/4546105b88c97a12.webp 2048w, /site-assets/4546105b88c97a12.webp 3840w" src="/site-assets/4546105b88c97a12.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Incredibox: Cool as Ice</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/kogama-christmas-runner">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Kogama: Christmas Runner" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/07686c02e26608b5.webp 160w, /site-assets/3e91f5822123296f.webp 240w, /site-assets/7c66d59438c58c3f.webp 320w, /site-assets/7c66d59438c58c3f.webp 328w, /site-assets/7c66d59438c58c3f.webp 492w, /site-assets/7c66d59438c58c3f.webp 656w, /site-assets/7c66d59438c58c3f.webp 1200w, /site-assets/7c66d59438c58c3f.webp 1920w, /site-assets/7c66d59438c58c3f.webp 2048w, /site-assets/7c66d59438c58c3f.webp 3840w" src="/site-assets/7c66d59438c58c3f.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Kogama: Christmas Runner</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Action</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/grinch-chase-santa">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Grinch Chase Santa" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/fc58671446666019.webp 160w, /site-assets/b6bbbb047377e147.webp 240w, /site-assets/fd02b9b7d93e1575.webp 320w, /site-assets/fd02b9b7d93e1575.webp 328w, /site-assets/fd02b9b7d93e1575.webp 492w, /site-assets/fd02b9b7d93e1575.webp 656w, /site-assets/fd02b9b7d93e1575.webp 1200w, /site-assets/fd02b9b7d93e1575.webp 1920w, /site-assets/fd02b9b7d93e1575.webp 2048w, /site-assets/fd02b9b7d93e1575.webp 3840w" src="/site-assets/fd02b9b7d93e1575.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Grinch Chase Santa</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Adventure</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/xmas-hexa-sort">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Xmas Hexa Sort" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/36c15bbdf1e43345.webp 160w, /site-assets/c36bf6b04b0ae6ac.webp 240w, /site-assets/f5165e4ca29cb40f.webp 320w, /site-assets/f5165e4ca29cb40f.webp 328w, /site-assets/f5165e4ca29cb40f.webp 492w, /site-assets/f5165e4ca29cb40f.webp 656w, /site-assets/f5165e4ca29cb40f.webp 1200w, /site-assets/f5165e4ca29cb40f.webp 1920w, /site-assets/f5165e4ca29cb40f.webp 2048w, /site-assets/f5165e4ca29cb40f.webp 3840w" src="/site-assets/f5165e4ca29cb40f.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Xmas Hexa Sort</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/pencil-rush">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Pencil Rush" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/91dd78fbeb26c06b.webp 160w, /site-assets/2dcdd4c6a2483233.webp 240w, /site-assets/717476404ac0d745.webp 320w, /site-assets/717476404ac0d745.webp 328w, /site-assets/717476404ac0d745.webp 492w, /site-assets/717476404ac0d745.webp 656w, /site-assets/717476404ac0d745.webp 1200w, /site-assets/717476404ac0d745.webp 1920w, /site-assets/717476404ac0d745.webp 2048w, /site-assets/717476404ac0d745.webp 3840w" src="/site-assets/717476404ac0d745.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Pencil Rush</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/fashion-box-christmas-diva">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Fashion Box: Christmas Diva" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/242aa8e527dfe042.webp 160w, /site-assets/5cdd3c1acad78dc1.webp 240w, /site-assets/a5f8a4257c9eb10f.webp 320w, /site-assets/a5f8a4257c9eb10f.webp 328w, /site-assets/a5f8a4257c9eb10f.webp 492w, /site-assets/a5f8a4257c9eb10f.webp 656w, /site-assets/a5f8a4257c9eb10f.webp 1200w, /site-assets/a5f8a4257c9eb10f.webp 1920w, /site-assets/a5f8a4257c9eb10f.webp 2048w, /site-assets/a5f8a4257c9eb10f.webp 3840w" src="/site-assets/a5f8a4257c9eb10f.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Fashion Box: Christmas Diva</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Beauty</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/santa-vs-skritch">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Santa Vs Skritch" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/70054db1e0865dc4.webp 160w, /site-assets/f5b2f232aa5181ab.webp 240w, /site-assets/3112c740f5e3aac8.webp 320w, /site-assets/3112c740f5e3aac8.webp 328w, /site-assets/3112c740f5e3aac8.webp 492w, /site-assets/3112c740f5e3aac8.webp 656w, /site-assets/3112c740f5e3aac8.webp 1200w, /site-assets/3112c740f5e3aac8.webp 1920w, /site-assets/3112c740f5e3aac8.webp 2048w, /site-assets/3112c740f5e3aac8.webp 3840w" src="/site-assets/3112c740f5e3aac8.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Santa Vs Skritch</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Sports</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/vex-3-xmas">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Vex 3 Xmas" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/4a5b8e042e50be1f.webp 160w, /site-assets/abcd2b003425d21c.webp 240w, /site-assets/a723d7a1f5236e7f.webp 320w, /site-assets/a723d7a1f5236e7f.webp 328w, /site-assets/a723d7a1f5236e7f.webp 492w, /site-assets/a723d7a1f5236e7f.webp 656w, /site-assets/a723d7a1f5236e7f.webp 1200w, /site-assets/a723d7a1f5236e7f.webp 1920w, /site-assets/a723d7a1f5236e7f.webp 2048w, /site-assets/a723d7a1f5236e7f.webp 3840w" src="/site-assets/a723d7a1f5236e7f.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Vex 3 Xmas</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Action</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/google-santa-tracker">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Google Santa Tracker" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/8f7569233c83a83e.webp 160w, /site-assets/c87da252b9838597.webp 240w, /site-assets/52cd6cfb1e81c5c2.webp 320w, /site-assets/52cd6cfb1e81c5c2.webp 328w, /site-assets/52cd6cfb1e81c5c2.webp 492w, /site-assets/52cd6cfb1e81c5c2.webp 656w, /site-assets/52cd6cfb1e81c5c2.webp 1200w, /site-assets/52cd6cfb1e81c5c2.webp 1920w, /site-assets/52cd6cfb1e81c5c2.webp 2048w, /site-assets/52cd6cfb1e81c5c2.webp 3840w" src="/site-assets/52cd6cfb1e81c5c2.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Google Santa Tracker</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/beaver-s-blocks">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Beaver's Blocks" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/cdf5c9c4a51de9e0.webp 160w, /site-assets/8156aa7814fd807f.webp 240w, /site-assets/faca4f2793377625.webp 320w, /site-assets/faca4f2793377625.webp 328w, /site-assets/faca4f2793377625.webp 492w, /site-assets/faca4f2793377625.webp 656w, /site-assets/faca4f2793377625.webp 1200w, /site-assets/faca4f2793377625.webp 1920w, /site-assets/faca4f2793377625.webp 2048w, /site-assets/faca4f2793377625.webp 3840w" src="/site-assets/faca4f2793377625.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Beaver's Blocks</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/santa-s-delivery">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Santa's Delivery" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/a6e33b793b367d48.webp 160w, /site-assets/07f86ad6317725b5.webp 240w, /site-assets/d9f17bf58f78bcca.webp 320w, /site-assets/d9f17bf58f78bcca.webp 328w, /site-assets/d9f17bf58f78bcca.webp 492w, /site-assets/d9f17bf58f78bcca.webp 656w, /site-assets/d9f17bf58f78bcca.webp 1200w, /site-assets/d9f17bf58f78bcca.webp 1920w, /site-assets/d9f17bf58f78bcca.webp 2048w, /site-assets/d9f17bf58f78bcca.webp 3840w" src="/site-assets/d9f17bf58f78bcca.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Santa's Delivery</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/winter-clash-3d">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Winter Clash 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/a0af18d954cc0643.webp 160w, /site-assets/185008a4ada3f3f2.webp 240w, /site-assets/537909f7f90df9a2.webp 320w, /site-assets/537909f7f90df9a2.webp 328w, /site-assets/537909f7f90df9a2.webp 492w, /site-assets/537909f7f90df9a2.webp 656w, /site-assets/537909f7f90df9a2.webp 1200w, /site-assets/537909f7f90df9a2.webp 1920w, /site-assets/537909f7f90df9a2.webp 2048w, /site-assets/537909f7f90df9a2.webp 3840w" src="/site-assets/537909f7f90df9a2.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Winter Clash 3D</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Shooting</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/ellie-christmas-makeup">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Ellie Christmas Makeup" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/18e26f62ac0cc57c.webp 160w, /site-assets/b5182a41884eb802.webp 240w, /site-assets/f4cc5908daa75219.webp 320w, /site-assets/f4cc5908daa75219.webp 328w, /site-assets/f4cc5908daa75219.webp 492w, /site-assets/f4cc5908daa75219.webp 656w, /site-assets/f4cc5908daa75219.webp 1200w, /site-assets/f4cc5908daa75219.webp 1920w, /site-assets/f4cc5908daa75219.webp 2048w, /site-assets/f4cc5908daa75219.webp 3840w" src="/site-assets/f4cc5908daa75219.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Ellie Christmas Makeup</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Beauty</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/parkour-block-xmas-special">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Parkour Block Xmas Special" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/a83c6ec30555ae49.webp 160w, /site-assets/3f14c455dee8e623.webp 240w, /site-assets/240a9fe8311ef50f.webp 320w, /site-assets/240a9fe8311ef50f.webp 328w, /site-assets/240a9fe8311ef50f.webp 492w, /site-assets/240a9fe8311ef50f.webp 656w, /site-assets/240a9fe8311ef50f.webp 1200w, /site-assets/240a9fe8311ef50f.webp 1920w, /site-assets/240a9fe8311ef50f.webp 2048w, /site-assets/240a9fe8311ef50f.webp 3840w" src="/site-assets/240a9fe8311ef50f.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Parkour Block Xmas Special</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Action</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/doc-darling-santa-surgery">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Doc Darling Santa Surgery" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/d2ed9893a0c9fdf0.webp 160w, /site-assets/7e05cdc0c1c9ec51.webp 240w, /site-assets/ae87bd10f4df68b8.webp 320w, /site-assets/ae87bd10f4df68b8.webp 328w, /site-assets/ae87bd10f4df68b8.webp 492w, /site-assets/ae87bd10f4df68b8.webp 656w, /site-assets/ae87bd10f4df68b8.webp 1200w, /site-assets/ae87bd10f4df68b8.webp 1920w, /site-assets/ae87bd10f4df68b8.webp 2048w, /site-assets/ae87bd10f4df68b8.webp 3840w" src="/site-assets/ae87bd10f4df68b8.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Doc Darling Santa Surgery</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Adventure</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/jewel-christmas-story">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Jewel Christmas Story" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/e3cf76ebcf914ed4.webp 160w, /site-assets/4bf11e33649dbf0a.webp 240w, /site-assets/acccfff5e22d8426.webp 320w, /site-assets/acccfff5e22d8426.webp 328w, /site-assets/acccfff5e22d8426.webp 492w, /site-assets/acccfff5e22d8426.webp 656w, /site-assets/acccfff5e22d8426.webp 1200w, /site-assets/acccfff5e22d8426.webp 1920w, /site-assets/acccfff5e22d8426.webp 2048w, /site-assets/acccfff5e22d8426.webp 3840w" src="/site-assets/acccfff5e22d8426.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Jewel Christmas Story</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 6.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/fnf-the-holiday-mod">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="FNF: The Holiday Mod" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/b1c13056ea71b42c.webp 160w, /site-assets/b4c6bb4e544f42e5.webp 240w, /site-assets/59ef49b14efc4ab7.webp 320w, /site-assets/59ef49b14efc4ab7.webp 328w, /site-assets/59ef49b14efc4ab7.webp 492w, /site-assets/59ef49b14efc4ab7.webp 656w, /site-assets/59ef49b14efc4ab7.webp 1200w, /site-assets/59ef49b14efc4ab7.webp 1920w, /site-assets/59ef49b14efc4ab7.webp 2048w, /site-assets/59ef49b14efc4ab7.webp 3840w" src="/site-assets/59ef49b14efc4ab7.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: The Holiday Mod</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/snowcross-stunts-x3m">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Snowcross Stunts X3M" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/611bfa140cbc2480.webp 160w, /site-assets/6e00a7594d03fa6b.webp 240w, /site-assets/8c93c9c11795d1d9.webp 320w, /site-assets/8c93c9c11795d1d9.webp 328w, /site-assets/8c93c9c11795d1d9.webp 492w, /site-assets/8c93c9c11795d1d9.webp 656w, /site-assets/8c93c9c11795d1d9.webp 1200w, /site-assets/8c93c9c11795d1d9.webp 1920w, /site-assets/8c93c9c11795d1d9.webp 2048w, /site-assets/8c93c9c11795d1d9.webp 3840w" src="/site-assets/8c93c9c11795d1d9.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Snowcross Stunts X3M</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/heavy-jeep-winter-driving">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/b4c696cf54cb93d8.webp" srcSet="/site-assets/b4c696cf54cb93d8.webp 160w, /site-assets/9ce870f750042da4.webp 240w, /site-assets/21f9dc40defd8351.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Heavy Jeep Winter Driving" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Heavy Jeep Winter Driving</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/getting-over-snow">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/25a4677dd4f74659.webp" srcSet="/site-assets/25a4677dd4f74659.webp 160w, /site-assets/e77f4897aeaa8ee4.webp 240w, /site-assets/d659a43c79975a19.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Getting Over Snow" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Getting Over Snow</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Adventure</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/semi-truck-snow-simulator">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/5d948f1cf5227b92.webp" srcSet="/site-assets/5d948f1cf5227b92.webp 160w, /site-assets/ab4dada691d8049a.webp 240w, /site-assets/305a52fd707126dd.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Semi Truck Snow Simulator" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Semi Truck Snow Simulator</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Adventure</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/suv-snow-driving-3d">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/c841ef31533a78aa.webp" srcSet="/site-assets/c841ef31533a78aa.webp 160w, /site-assets/d6af257b24ccb68c.webp 240w, /site-assets/edea80c4d30821af.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SUV Snow Driving 3d" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">SUV Snow Driving 3d</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/moto-x3m-4-winter">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0308e7c1ccedbf0f.webp" srcSet="/site-assets/0308e7c1ccedbf0f.webp 160w, /site-assets/cec5214f6acb7d2b.webp 240w, /site-assets/31e4e37ff996d8b4.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Moto X3M 4: Winter" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Moto X3M 4: Winter</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/snowball-io">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/db34ee149bae1b55.webp" srcSet="/site-assets/db34ee149bae1b55.webp 160w, /site-assets/1454753278d1fba5.webp 240w, /site-assets/e4884dbb3b9952fd.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snowball.io" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Snowball.io</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">.IO</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/prinxy-winterella">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/60d99cfe93f2dc89.webp" srcSet="/site-assets/60d99cfe93f2dc89.webp 160w, /site-assets/f5af3a1bb49022d4.webp 240w, /site-assets/80cfda275e912f9f.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Prinxy Winterella" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Prinxy Winterella</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Beauty</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/truck-driver-snowy-roads">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/51a41a2af796e853.webp" srcSet="/site-assets/51a41a2af796e853.webp 160w, /site-assets/8609447820a797fe.webp 240w, /site-assets/7a59e77a817c146d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Truck Driver: Snowy Roads" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Truck Driver: Snowy Roads</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
        </div>
      </div>
      <div aria-hidden="true" />
      <p className={"\x73r-only"} role="status" />
      <div>
        <img src="/site-assets/bd14841151fd57fc.webp" alt="End of game" loading="lazy" />
      </div>
      <div>
        <div />
      </div>
      <div>
        <div>
          <div>
            <h2>Free Christmas games online</h2>
            <p>Play free Christmas games in your browser, with no download and no sign-up. Help Santa deliver his gifts, run a snowy parkour course, chase the Grinch, play a festive match-3 or hexa sort, or dress up for the party. There are games for every age, on a computer, a tablet, a phone or a Chromebook.</p>
          </div>
          <div>
            <h2>What you can play</h2>
            <p>The list runs from quick holiday puzzles to snow racing and runner games. Winter favourites such as Snow Rider 3D and snowy truck driving are here too, since the season runs from the first snow to New Year. Sort the page by trending, new or top rated to find a game that fits.</p>
          </div>
          <div>
            <h2>More for the holidays</h2>
            <p>When the snow stays after Christmas, our <a href="/tags/winter" target="_self">winter games</a> keep going. For something to play with family at the table, try the <a href="/tags/2-player" target="_self">2 player games</a>, or browse the <a href="/tags/dress-up" target="_self">dress-up games</a> for festive outfits.</p>
          </div>
        </div>
      </div>
      <section aria-labelledby="hub-faq-heading">
        <h2 id="hub-faq-heading">Christmas games: questions and answers</h2>
        <div>
          <div>
            <h3>What are the most played Christmas games right now?</h3>
            <p>HahaGames has 22 Christmas games. The most played right now are <a href="/game/snow-rider-3d">Snow Rider 3D</a>, <a href="/game/moto-traffic-rider">Moto Traffic Rider</a>, <a href="/game/incredibox-cool-as-ice">Incredibox: Cool as Ice</a>, <a href="/game/google-santa-tracker">Google Santa Tracker</a>, and <a href="/game/escape-road-winter">Escape Road Winter</a>.</p>
          </div>
          <div>
            <h3>Which Christmas games can I play on my phone?</h3>
            <p>These Christmas games work on phones and tablets as well as on computers: <a href="/game/santa-haircut">Santa Haircut</a>, <a href="/game/winter-clash-3d">Winter Clash 3D</a>, <a href="/game/vex-3-xmas">Vex 3 Xmas</a>, <a href="/game/fashion-box-christmas-diva">Fashion Box: Christmas Diva</a>, and <a href="/game/ellie-christmas-makeup">Ellie Christmas Makeup</a>.</p>
          </div>
          <div>
            <h3>Which Christmas games are made for computers?</h3>
            <p>These Christmas games need a keyboard or mouse, so they are best played on a computer: <a href="/game/escape-road-winter">Escape Road Winter</a>.</p>
          </div>
        </div>
      </section>
    </div>
  </main>
  <footer>
    <div className="Footer_container__1Z6fg">
      <div className="Footer_logoBlock__JIgnn">
        <a href="/">
          <div className="Logo_logo__H5Fps Footer_logo__Hb7NB">
            <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
            <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
            <span className="Logo_hats___CszJ" style={{ width: "132px", height: "64px" }} aria-hidden="true">
              <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT" data-season-only="halloween">
                <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                    <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  </g>
                  <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
                  <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N" data-season-only="christmas">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                    <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                    <circle cx="21.2" cy="8.6" r="2.3" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX" data-season-only="winter">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                    <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                    <circle cx="12" cy="3.6" r="2.7" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                  <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                  <path className="Logo_hatRib__1odDC" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
                </svg>
              </span>
            </span>
          </div>
        </a>
        <p className="Footer_rights__sAiDl">© 2026 HahaGames. All rights reserved.</p>
      </div>
      <div className="Footer_linksBlock__uGsO3">
        <div className="Footer_links__dHuz3">
          <p className="Footer_linksHeader__RbtL_">Information</p>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="All games" href="/games" target="_blank">
            <p>All games</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Blog" href="/blog" target="_blank">
            <p>Blog</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="About us" href="/about" target="_blank">
            <p>About us</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="How we choose games" href="/editorial-policy" target="_blank">
            <p>How we choose games</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Privacy policy" href="/privacy-policy" target="_blank">
            <p>Privacy policy</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Terms and conditions" href="/terms-and-conditions" target="_blank">
            <p>Terms and conditions</p>
          </a>
        </div>
        <div className="Footer_links__dHuz3">
          <p className="Footer_linksHeader__RbtL_">Support</p>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Contact us" href="/contacts" target="_blank">
            <p>Contact us</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="FAQ" href="/faq" target="_blank">
            <p>FAQ</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="DMCA Requests" href="/dmca" target="_blank">
            <p>DMCA Requests</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Developers" href="/developers" target="_blank">
            <p>Developers</p>
          </a>
          <div className="RequestGame_container__STJjI">
            <p>
              <span>Request a game</span>
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="m6.31 6.535-.393-.043a1.458 1.458 0 0 1-1.3-1.302 83.81 83.81 0 0 1-.285-3.618c-.027-.548.557-.891 1.033-.62l2.356 1.342L9.537.74a.714.714 0 0 1 .928 0l1.816 1.553L14.637.952c.476-.271 1.06.072 1.032.62a83.682 83.682 0 0 1-.284 3.618 1.458 1.458 0 0 1-1.3 1.302l-.393.043c-1.192.13-2.426.265-3.691.265-1.265 0-2.5-.135-3.691-.265Zm-.585 1.733.394.043c1.181.129 2.514.275 3.882.275 1.368 0 2.701-.146 3.882-.275.133-.015.264-.03.394-.043a3.263 3.263 0 0 0 1.889-.872c.121-.115.304-.149.444-.058 1.007.65 1.715 1.711 1.842 2.97.188 1.86.316 3.909.309 5.778-.008 2.073-1.924 3.846-3.679 2.74-1.102-.693-1.688-1.73-1.907-2.751a.377.377 0 0 0-.364-.304H7.19a.377.377 0 0 0-.364.304c-.22 1.02-.805 2.058-1.907 2.752-1.754 1.105-3.67-.668-3.678-2.741-.008-1.87.12-3.918.308-5.778.127-1.259.835-2.32 1.843-2.97.14-.091.322-.057.444.058a3.262 3.262 0 0 0 1.89.872Zm-1.474 3.625c0-.493.4-.892.893-.892h.281v-.281a.893.893 0 0 1 1.786 0V11h.282a.893.893 0 0 1 0 1.786H7.21v.282a.893.893 0 0 1-1.786 0v-.282h-.28a.893.893 0 0 1-.894-.893Zm9.093-1.048c.494 0 .893.4.893.893v.31a.893.893 0 1 1-1.786 0v-.31c0-.493.4-.893.893-.893Z" fill="#868487" />
              </svg>
            </p>
          </div>
        </div>
      </div>
      <nav className="LocaleSwitcher_switcher__qNjSC" aria-label="Language">
        <button className="LocaleSwitcher_button___TNwD LocaleSwitcher_selector__RR3to" aria-expanded="false" aria-haspopup="true" aria-label="Select your language"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="42" height="42" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</button>
        <div className="LocaleSwitcher_popoverWrapper__qj4ht">
          <div className="LocaleSwitcher_popoverContent__7vQ_T">
            <p className="LocaleSwitcher_title__0oJ_4">Select your language</p>
            <ul className="LocaleSwitcher_localesWrapper__Y0elz">
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/tags/christmas" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/tags/christmas" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/tags/christmas" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/tags/christmas" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/tags/christmas" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/tags/christmas" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
              </li>
            </ul>
          </div>
          <div className="LocaleSwitcher_pointer__5qNDY" aria-hidden="true" />
        </div>
      </nav>
    </div>
  </footer>
</div>
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<a className="LandingTemplate_skipLink__EC_xi" href="#main-content">Skip to games</a>
<header className="Header_container__B7_rr">
  <div className="Header_brand__MZaII">
    <button className="Header_railToggle___M8w_" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">
      <svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}>
        <path d="M3 5h18M3 19h18" />
        <g className="Header_turn__d8hrN">
          <path d="M3 12h8" />
          <path className="Header_pointer__gOtA6" d="M14.5 8.6 20 12l-5.5 3.4z" />
        </g>
      </svg>
    </button>
    <a href="/">
      <div className="Logo_logo__H5Fps">
        <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
        <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
        <span className="Logo_hats___CszJ" style={{ width: "99px", height: "48px" }} aria-hidden="true">
          <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT" data-season-only="halloween">
            <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
              </g>
              <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
              <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
              <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
            </svg>
          </span>
          <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N" data-season-only="christmas">
            <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                <circle cx="21.2" cy="8.6" r="2.3" />
              </g>
              <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
              <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
              <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
            </svg>
          </span>
          <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX" data-season-only="winter">
            <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                <circle cx="12" cy="3.6" r="2.7" />
              </g>
              <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
              <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
              <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
              <path className="Logo_hatRib__1odDC" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
              <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
            </svg>
          </span>
        </span>
      </div>
    </a>
  </div>
  <form className="HeaderSearchField_search__UTzvi" role="search">
    <button className="HeaderSearchField_submit__eEBaS" type="submit" tabIndex={-1} aria-label="Search">
      <svg className="HeaderSearchField_decorator__9a0x_" width="17" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g clipPath="url(#search-new_svg__a)">
          <path d="m14.946 14.118-1.92-1.917a6.715 6.715 0 0 0 1.615-4.375 6.749 6.749 0 0 0-6.742-6.742 6.75 6.75 0 0 0-6.743 6.742A6.75 6.75 0 0 0 7.9 14.569c1.51 0 2.906-.5 4.03-1.34l1.957 1.95a.75.75 0 0 0 1.06-1.061ZM2.656 7.826A5.248 5.248 0 0 1 7.9 2.584a5.248 5.248 0 0 1 5.242 5.242 5.249 5.249 0 0 1-5.242 5.243 5.249 5.249 0 0 1-5.243-5.243Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
        </g>
        <defs>
          <clipPath id="search-new_svg__a">
            <path fill="currentColor" transform="translate(.072)" d="M0 0h16v16H0z" />
          </clipPath>
        </defs>
      </svg>
    </button>
    <div className="HeaderSearchField_loaderWrapper__7hiLU" aria-hidden="true">
      <div className="HeaderSearchField_loader__gR_3E" />
    </div>
    <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" {...({ enterkeyhint: "search" } as any)} />
    <span className={"\x73r-only"} role="status" aria-live="polite" />
  </form>
  <div className="Header_actions__r1_pF">
    <div className="ThemeSwitcher_container__v6mmi ThemeSwitcher_changeAnimation__jQppy">
      <button className="ThemeSwitcher_buttons__zP0mj" aria-label="Switch to dark mode">
        <div className="ThemeSwitcher_icon__ZZcQd">
          <svg className="ThemeSwitcher_fill__YwZxt" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 15A7.25 7.25 0 0 1 1 7.75c0-2.937 1.688-5.571 4.3-6.708a.5.5 0 0 1 .658.658c-.3.688-.458 1.57-.458 2.55a6.257 6.257 0 0 0 6.25 6.25c.98 0 1.862-.158 2.55-.458a.5.5 0 0 1 .658.658c-1.137 2.613-3.77 4.3-6.708 4.3Z" fill="currentColor" />
          </svg>
          <svg className="ThemeSwitcher_outline__G8JOe" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 4.25c0-.957.14-1.925.5-2.75-2.388 1.04-4 3.479-4 6.25a6.75 6.75 0 0 0 6.75 6.75c2.771 0 5.21-1.612 6.25-4-.825.36-1.793.5-2.75.5A6.75 6.75 0 0 1 5 4.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="ThemeSwitcher_icon__ZZcQd ThemeSwitcher_active__XGREH">
          <svg className="ThemeSwitcher_fill__YwZxt" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#sunny_svg__a)">
              <path d="M8 3.688A.688.688 0 0 1 7.312 3V1.5a.688.688 0 1 1 1.375 0V3A.688.688 0 0 1 8 3.688Zm0 11.5a.687.687 0 0 1-.688-.688V13a.687.687 0 0 1 1.375 0v1.5a.687.687 0 0 1-.687.688Zm3.536-10.036a.687.687 0 0 1-.487-1.174l1.061-1.06a.688.688 0 0 1 .972.972l-1.06 1.06a.686.686 0 0 1-.486.202Zm-8.132 8.132a.688.688 0 0 1-.486-1.174l1.06-1.06a.688.688 0 1 1 .973.972l-1.061 1.06a.685.685 0 0 1-.486.202ZM14.5 8.687H13a.687.687 0 0 1 0-1.374h1.5a.687.687 0 0 1 0 1.375Zm-11.5 0H1.5a.688.688 0 1 1 0-1.374H3a.688.688 0 0 1 0 1.375Zm9.596 4.597a.687.687 0 0 1-.486-.202l-1.06-1.06a.687.687 0 0 1 .972-.973l1.06 1.061a.687.687 0 0 1-.486 1.174ZM4.464 5.152a.684.684 0 0 1-.486-.201L2.918 3.89a.687.687 0 0 1 .972-.972l1.06 1.06a.688.688 0 0 1-.486 1.174ZM8 11.187a3.187 3.187 0 1 1 0-6.374 3.187 3.187 0 0 1 0 6.375Z" fill="currentColor" />
            </g>
            <defs>
              <clipPath id="sunny_svg__a">
                <path fill="#fff" d="M0 0h16v16H0z" />
              </clipPath>
            </defs>
          </svg>
          <svg className="ThemeSwitcher_outline__G8JOe" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 1.5V3m0 10v1.5m4.596-11.096-1.06 1.06m-7.072 7.072-1.06 1.06M14.5 8H13M3 8H1.5m11.096 4.596-1.06-1.06M4.464 4.464l-1.06-1.06M8 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeMiterlimit="10" strokeLinecap="round" />
          </svg>
        </div>
      </button>
    </div>
  </div>
</header>
<div className="LandingTemplate_mainContent__12PQq">
  <div className="Menu_container__ba_5p" id="site-nav">
    <div className="Menu_menuHeader__OGFAb">
      <div className="Menu_topHeader__GJN4H">
        <button className="Menu_back__7i6va" aria-label="Close menu">
          <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
    <div className="Menu_itemContainer__gpEeP">
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Home" data-text="Home" href="/" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5fb17ed147fb1c1a-9de6b9e8cf5a2ad642ba3fe4c5d6e76a.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Home</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="History" data-text="History" href="/history" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/71f2487bae576ce1-b16dd991bb559e06197adea37c2bc891.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">History</p>
        </div>
      </a>
      <button className="MenuItem_container__29P70" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 3) % 3); }}>
        <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/a8647cae5af44711-4e049723499dc27a356ef4bf52bbb9de.png\")" } as CSSProperties} />
        <p className="MenuItem_itemName__h_AF5">Random</p>
      </button>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="halloween">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Halloween" data-text="Halloween" href="/tags/halloween" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Halloween</p>
          </div>
        </a>
      </div>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="christmas">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Christmas" data-text="Christmas" href="/tags/christmas" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/af1d613764746acd-bc5e5136732fa4733b78ade697306101.png\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Christmas</p>
          </div>
        </a>
      </div>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="winter">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Winter" data-text="Winter" href="/tags/winter" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Winter</p>
          </div>
        </a>
      </div>
      <div className="Divider_divider__wn2K3" />
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label=".IO" data-text=".IO" href="/categories/io" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/ad20e919b2c1dd27-69fc239523f8ea0fe69a1c27e9ccc134.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">.IO</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Action" data-text="Action" href="/categories/action" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/398050cba9adc83b-6ddabeba7c32fbc5101547ebd6b4d130.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Action</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Adventure" data-text="Adventure" href="/categories/adventure" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5cd4ac8fb080c5d0-7b5fd3f3ed65590385f942e53729da55.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Adventure</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Arcade" data-text="Arcade" href="/categories/arcade" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/168572d1f05af6c4-1ef8ab50cce6a34f42aead35b4bc8436.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Arcade</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Beauty" data-text="Beauty" href="/categories/beauty" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b290e0c160bfc337-76624a1463b42d1bed5a516199dfa76a.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Beauty</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Casual" data-text="Casual" href="/categories/casual" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/803c7b53fdd83bc5-b8dd0af9f85a2c0b4f4d43d00d7cdc9e.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Casual</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Clicker" data-text="Clicker" href="/categories/clicker" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/11e6718dc5b8b547-dfa759c8a5830bafa333a33f6763b83e.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Clicker</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Driving" data-text="Driving" href="/categories/driving" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b8248c77b2a79944-bd631e72c9179c17f1fbfc2e65953b60.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Driving</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/f4e261c1342e1b63-cfeb122755144c6bcb2a19bbabc363bc.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Puzzle</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Shooting" data-text="Shooting" href="/categories/shooting" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/12b34440a1242864-870079cb912b25d2ca46961530d68052.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Shooting</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Sports" data-text="Sports" href="/categories/sports" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/fbc95cd489286435-f4a2e0567c2da33e43d2d31b0ec8cf92.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Sports</p>
        </div>
      </a>
      <div className="Divider_divider__wn2K3" />
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Unblocked" data-text="Unblocked" href="/tags/unblocked" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/bc427122ba284be9-f6c102f0d9c16cc44403bce6535447f3.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Unblocked</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Tags" data-text="Tags" href="/tags" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/4f48222ae3d164b7-64b08b0d312e535d49c6037c5ca22e3b.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Tags</p>
        </div>
      </a>
    </div>
  </div>
  <main className="LandingTemplate_main__vPBHt LandingTemplate_fullHeight__SqU5o" id="main-content" tabIndex={-1}>
    <div className="SingleGame_container__Z98tj">
      <div className="SingleGame_gameBlock__NLr4D">
        <div className="SingleGame_leftGames__sYiU_">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mosaic-puzzle-art">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Mosaic Puzzle Art" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/3fecac0c99451254.webp 160w, /site-assets/48683dfe0ff55b30.webp 240w, /site-assets/fd1193a7933fee97.webp 320w, /site-assets/fd1193a7933fee97.webp 328w, /site-assets/fd1193a7933fee97.webp 492w, /site-assets/fd1193a7933fee97.webp 656w, /site-assets/fd1193a7933fee97.webp 1200w, /site-assets/fd1193a7933fee97.webp 1920w, /site-assets/fd1193a7933fee97.webp 2048w, /site-assets/fd1193a7933fee97.webp 3840w" src="/site-assets/fd1193a7933fee97.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mosaic Puzzle Art</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/hello-kitty-ferris-wheel-friends">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Hello Kitty: Ferris Wheel Friends" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ef6b51c6499ff0e7.webp 160w, /site-assets/5495a82351fb9b0b.webp 240w, /site-assets/fd5da4d50efc8bec.webp 320w, /site-assets/fd5da4d50efc8bec.webp 328w, /site-assets/fd5da4d50efc8bec.webp 492w, /site-assets/fd5da4d50efc8bec.webp 656w, /site-assets/fd5da4d50efc8bec.webp 1200w, /site-assets/fd5da4d50efc8bec.webp 1920w, /site-assets/fd5da4d50efc8bec.webp 2048w, /site-assets/fd5da4d50efc8bec.webp 3840w" src="/site-assets/fd5da4d50efc8bec.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hello Kitty: Ferris Wheel Friends</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/catch-the-bear">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Catch the Bear" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ec7a9c005785574f.webp 160w, /site-assets/455046d3501215d0.webp 240w, /site-assets/8074602d398d5510.webp 320w, /site-assets/8074602d398d5510.webp 328w, /site-assets/8074602d398d5510.webp 492w, /site-assets/8074602d398d5510.webp 656w, /site-assets/8074602d398d5510.webp 1200w, /site-assets/8074602d398d5510.webp 1920w, /site-assets/8074602d398d5510.webp 2048w, /site-assets/8074602d398d5510.webp 3840w" src="/site-assets/8074602d398d5510.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Catch the Bear</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 5.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mahjong-magic-islands">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Mahjong Magic Islands" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/dd924f9a661de7e8.webp 160w, /site-assets/bd17a7cf1960b27c.webp 240w, /site-assets/7dedc905dad077af.webp 320w, /site-assets/7dedc905dad077af.webp 328w, /site-assets/7dedc905dad077af.webp 492w, /site-assets/7dedc905dad077af.webp 656w, /site-assets/7dedc905dad077af.webp 1200w, /site-assets/7dedc905dad077af.webp 1920w, /site-assets/7dedc905dad077af.webp 2048w, /site-assets/7dedc905dad077af.webp 3840w" src="/site-assets/7dedc905dad077af.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mahjong Magic Islands</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/canuckle">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Canuckle" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/e14f470a65a176f2.webp 160w, /site-assets/0de0deb3d4c3c7f0.webp 240w, /site-assets/608c52407242fa39.webp 320w, /site-assets/608c52407242fa39.webp 328w, /site-assets/608c52407242fa39.webp 492w, /site-assets/608c52407242fa39.webp 656w, /site-assets/608c52407242fa39.webp 1200w, /site-assets/608c52407242fa39.webp 1920w, /site-assets/608c52407242fa39.webp 2048w, /site-assets/608c52407242fa39.webp 3840w" src="/site-assets/608c52407242fa39.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Canuckle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/word-waffle">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Word Waffle" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/dcbf8d0b880de2ed.webp 160w, /site-assets/d5e3f900378d5643.webp 240w, /site-assets/82203f555c87cce0.webp 320w, /site-assets/82203f555c87cce0.webp 328w, /site-assets/82203f555c87cce0.webp 492w, /site-assets/82203f555c87cce0.webp 656w, /site-assets/82203f555c87cce0.webp 1200w, /site-assets/82203f555c87cce0.webp 1920w, /site-assets/82203f555c87cce0.webp 2048w, /site-assets/82203f555c87cce0.webp 3840w" src="/site-assets/82203f555c87cce0.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Word Waffle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/text-talk">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Text Talk" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/731086d29346f663.webp 160w, /site-assets/238893e1f7dff14c.webp 240w, /site-assets/538a7392dce28333.webp 320w, /site-assets/538a7392dce28333.webp 328w, /site-assets/538a7392dce28333.webp 492w, /site-assets/538a7392dce28333.webp 656w, /site-assets/538a7392dce28333.webp 1200w, /site-assets/538a7392dce28333.webp 1920w, /site-assets/538a7392dce28333.webp 2048w, /site-assets/538a7392dce28333.webp 3840w" src="/site-assets/538a7392dce28333.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Text Talk</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/forest-match">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Forest Match" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/f7f09e0fe25a1b5a.webp 160w, /site-assets/6509a8d7b630b069.webp 240w, /site-assets/151a94ec286e7dbc.webp 320w, /site-assets/151a94ec286e7dbc.webp 328w, /site-assets/151a94ec286e7dbc.webp 492w, /site-assets/151a94ec286e7dbc.webp 656w, /site-assets/151a94ec286e7dbc.webp 1200w, /site-assets/151a94ec286e7dbc.webp 1920w, /site-assets/151a94ec286e7dbc.webp 2048w, /site-assets/151a94ec286e7dbc.webp 3840w" src="/site-assets/151a94ec286e7dbc.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Forest Match</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
        </div>
        <div className="SingleGame_gameFrame__MkHoQ">
          <div className="Frame_container__8_tEP">
            <div className="Frame_gameWrapper__27dNh">
              <div className="Frame_iframeBlockGame__G9LZu" id="iframeBlockGame">
                <div className="Frame_wgAdLayer__JFvAr">
                  <div className="Frame_wgAdGameWrapper__Suwy7" id="gameBlockAdvertisingWGWrapper">
                    <div style={{ display: "none" }} id="wgAd8jo3qulc" data-wgplayer="true" />
                  </div>
                </div>
              </div>
            </div>
            <div className="Controls_container__jCI56">
              <p className="Controls_titleBlock__d_IAj">Fishing Duels</p>
              <div className="Controls_controls__P2fsw">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>8</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>5</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Dislike</span>
                    </div>
                  </div>
                </div>
                <div className="Controls_controlsButtonBlock__BO6wB">
                  <div className="Tooltip_container__18efG Controls_tooltip__l0WWE">
                    <button className="Controls_shareButton__QCmsw" aria-label="Share">
                      <div className="Controls_shareIcon__TrDdD" />
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Share</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG Controls_tooltip__l0WWE Controls_showTheatreModeBtn__ysGYk">
                    <svg className="Controls_theatreModeIcon__laTtj" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <mask id="theatre-mode_svg__a" fill="#fff">
                        <rect x="0.833" y="3.332" width="18.333" height="13.333" rx="1" />
                      </mask>
                      <rect x="0.833" y="3.332" width="18.333" height="13.333" rx="1" stroke="currentColor" strokeWidth="2.5" mask="url(#theatre-mode_svg__a)" />
                    </svg>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Theatre mode</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <svg className="Controls_fullScreenIcon__2aOqr" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16.875 12.5v4.375H12.5m3.977-.4-4.602-4.6M3.125 7.5V3.125H7.5m-3.977.4 4.602 4.6m4.375-5h4.375V7.5m-.4-3.977-4.6 4.602M7.5 16.875H3.125V12.5m.4 3.977 4.6-4.602" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Full screen</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="SingleGame_underGame__Ly98t">
            <div className="SingleGame_underGameLeft__92NWV">
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_underGameLeftCard__ElLkr">
                <a className="GameCard_link__t5f9a" href="/game/tomb-of-the-mask">
                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/734fed416445a23f.webp" srcSet="/site-assets/734fed416445a23f.webp 160w, /site-assets/f776ea87e89f33f5.webp 240w, /site-assets/8fd6c42c9b883d29.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Tomb Of The Mask" loading="lazy" decoding="async" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Tomb Of The Mask</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u">
                  <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9">
                    <span>Top rated</span>
                    <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                  </div>
                </div>
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_underGameLeftCard__ElLkr">
                <a className="GameCard_link__t5f9a" href="/game/granny-2-original">
                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/e7bc425913b63ed3.webp" srcSet="/site-assets/e7bc425913b63ed3.webp 160w, /site-assets/7d370be700c0f5b8.webp 240w, /site-assets/a2042be1c681279a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny 2 Original" loading="lazy" decoding="async" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Granny 2 Original</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.1</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
            </div>
            <div className="SingleGame_underGameWithAd__CECbn">
              <div className="SingleGame_underGameTop__Doryp SingleGame_gameList__bIsPu">
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/veck-io">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Veck.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/0e89b0b34320dac1.webp 160w, /site-assets/815c4f312b88490b.webp 240w, /site-assets/6a1737c9daa39926.webp 320w, /site-assets/6a1737c9daa39926.webp 328w, /site-assets/6a1737c9daa39926.webp 492w, /site-assets/6a1737c9daa39926.webp 656w, /site-assets/6a1737c9daa39926.webp 1200w, /site-assets/6a1737c9daa39926.webp 1920w, /site-assets/6a1737c9daa39926.webp 2048w, /site-assets/6a1737c9daa39926.webp 3840w" src="/site-assets/6a1737c9daa39926.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Veck.io</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">.IO</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/bloxd-io">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Bloxd.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/da0c64403416f865.webp 160w, /site-assets/587861911a707b62.webp 240w, /site-assets/3c38d06c0ed3ac61.webp 320w, /site-assets/3c38d06c0ed3ac61.webp 328w, /site-assets/3c38d06c0ed3ac61.webp 492w, /site-assets/3c38d06c0ed3ac61.webp 656w, /site-assets/3c38d06c0ed3ac61.webp 1200w, /site-assets/3c38d06c0ed3ac61.webp 1920w, /site-assets/3c38d06c0ed3ac61.webp 2048w, /site-assets/3c38d06c0ed3ac61.webp 3840w" src="/site-assets/3c38d06c0ed3ac61.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Bloxd.io</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">.IO</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/2v2-io">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="2v2.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/1368c50064b1d6b7.webp 160w, /site-assets/a22e82f56fbe96f2.webp 240w, /site-assets/bdf110f8623b6111.webp 320w, /site-assets/bdf110f8623b6111.webp 328w, /site-assets/bdf110f8623b6111.webp 492w, /site-assets/bdf110f8623b6111.webp 656w, /site-assets/bdf110f8623b6111.webp 1200w, /site-assets/bdf110f8623b6111.webp 1920w, /site-assets/bdf110f8623b6111.webp 2048w, /site-assets/bdf110f8623b6111.webp 3840w" src="/site-assets/bdf110f8623b6111.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">2v2.io</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">.IO</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/fortzone-battle-royale">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Fortzone Battle Royale" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/2ee8f3b72c94f96f.webp 160w, /site-assets/656438d92be51966.webp 240w, /site-assets/a186251d89bf3910.webp 320w, /site-assets/a186251d89bf3910.webp 328w, /site-assets/a186251d89bf3910.webp 492w, /site-assets/a186251d89bf3910.webp 656w, /site-assets/a186251d89bf3910.webp 1200w, /site-assets/a186251d89bf3910.webp 1920w, /site-assets/a186251d89bf3910.webp 2048w, /site-assets/a186251d89bf3910.webp 3840w" src="/site-assets/a186251d89bf3910.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Fortzone Battle Royale</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Shooting</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.1</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/soccer-bros">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Soccer Bros" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/54547fcd016e3bfa.webp 160w, /site-assets/55c6b5e3fa072ceb.webp 240w, /site-assets/1a58ab66711a39cc.webp 320w, /site-assets/1a58ab66711a39cc.webp 328w, /site-assets/1a58ab66711a39cc.webp 492w, /site-assets/1a58ab66711a39cc.webp 656w, /site-assets/1a58ab66711a39cc.webp 1200w, /site-assets/1a58ab66711a39cc.webp 1920w, /site-assets/1a58ab66711a39cc.webp 2048w, /site-assets/1a58ab66711a39cc.webp 3840w" src="/site-assets/1a58ab66711a39cc.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Soccer Bros</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Sports</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
              </div>
              <div className="SingleGame_advertisingUnderGameFrame__G9zYV">
                <div style={{ margin: "0px auto", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ margin: "0px auto", display: "flex", flexDirection: "column", justifyContent: "center", width: "100%" }} id="wgAdPlacement_3">
                    <div style={{ border: "0pt", margin: "auto", textAlign: "center", width: "728px", height: "0px" } as CSSProperties} id="google_ads_iframe_/1002212,22745449664/WGAFC/Hahagames.com/Under_0__container__" />
                  </div>
                </div>
              </div>
              <div className="SingleGame_gameList__bIsPu SingleGame_underGameBottom__cw0gm">
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/footix-io">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/43b5832b528aaee2.webp" srcSet="/site-assets/43b5832b528aaee2.webp 160w, /site-assets/cb30d02b43b439ed.webp 240w, /site-assets/bdb7a96da640f8b8.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Footix.io" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Footix.io</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Sports</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/truck-driver-snowy-roads">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/51a41a2af796e853.webp" srcSet="/site-assets/51a41a2af796e853.webp 160w, /site-assets/8609447820a797fe.webp 240w, /site-assets/7a59e77a817c146d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Truck Driver: Snowy Roads" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Truck Driver: Snowy Roads</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/kogama-longest-stairs">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/681abc708e4c3503.webp" srcSet="/site-assets/681abc708e4c3503.webp 160w, /site-assets/ee2bcbb0fcd91ce2.webp 240w, /site-assets/66ae625757ab5d72.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Kogama Longest Stairs" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Kogama Longest Stairs</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Casual</span>
                        <span className="GameCard_captionRating__QOWX9">★ 6.8</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/squadblast">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/72fe195f0375309e.webp" srcSet="/site-assets/72fe195f0375309e.webp 160w, /site-assets/e2333f4d7c2db544.webp 240w, /site-assets/a533525e5fe18bb5.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SquadBlast" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">SquadBlast</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Action</span>
                        <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/gardenescape">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/a036c60d3d87a5e6.webp" srcSet="/site-assets/a036c60d3d87a5e6.webp 160w, /site-assets/c8e527f9b660954c.webp 240w, /site-assets/1aa8c3365833bf1f.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GardenEscape" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">GardenEscape</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Clicker</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
              </div>
            </div>
          </div>
          <div className="SingleGame_advertisingUnderDescription__CtBrM" />
        </div>
        <div className="SingleGame_rightGames__VLH3x">
          <div className="SingleGame_rightAdsWrapper__Muqh0">
            <div className="SingleGame_rightSidebarBigBanner__8oEEy">
              <div style={{ display: "flex", marginTop: "0px", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", marginTop: "0px", flexDirection: "column", justifyContent: "center", width: "100%" }} id="wgAdPlacement_1">
                  <div style={{ border: "0pt", margin: "auto", textAlign: "center", width: "300px", height: "0px" } as CSSProperties} id="google_ads_iframe_/1002212,22745449664/WGAFC/Hahagames.com/Right_0__container__" />
                </div>
              </div>
            </div>
            <div className="SingleGame_underBigAds__QLoIY">
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/the-visitor">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="The Visitor" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/668ed315cb8a8d8a.webp 160w, /site-assets/5621e62b0e4538ae.webp 240w, /site-assets/66bc12f82323a793.webp 320w, /site-assets/66bc12f82323a793.webp 328w, /site-assets/66bc12f82323a793.webp 492w, /site-assets/66bc12f82323a793.webp 656w, /site-assets/66bc12f82323a793.webp 1200w, /site-assets/66bc12f82323a793.webp 1920w, /site-assets/66bc12f82323a793.webp 2048w, /site-assets/66bc12f82323a793.webp 3840w" src="/site-assets/66bc12f82323a793.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">The Visitor</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/sandspiel">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Sandspiel" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/db3752c719ea5c5c.webp 160w, /site-assets/0f435c1dca23e506.webp 240w, /site-assets/5369ca41d52bb01c.webp 320w, /site-assets/5369ca41d52bb01c.webp 328w, /site-assets/5369ca41d52bb01c.webp 492w, /site-assets/5369ca41d52bb01c.webp 656w, /site-assets/5369ca41d52bb01c.webp 1200w, /site-assets/5369ca41d52bb01c.webp 1920w, /site-assets/5369ca41d52bb01c.webp 2048w, /site-assets/5369ca41d52bb01c.webp 3840w" src="/site-assets/5369ca41d52bb01c.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Sandspiel</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/word-hurdle-unlimited">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Word Hurdle Unlimited" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c64b218eb9ce8a34.webp 160w, /site-assets/6487a22cfaaac91b.webp 240w, /site-assets/56020314533567f7.webp 320w, /site-assets/56020314533567f7.webp 328w, /site-assets/56020314533567f7.webp 492w, /site-assets/56020314533567f7.webp 656w, /site-assets/56020314533567f7.webp 1200w, /site-assets/56020314533567f7.webp 1920w, /site-assets/56020314533567f7.webp 2048w, /site-assets/56020314533567f7.webp 3840w" src="/site-assets/56020314533567f7.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Word Hurdle Unlimited</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 8.1</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/break-your-brain">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Break Your Brain" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ad2879f80d01953e.webp 160w, /site-assets/b2242b4281bf0fc5.webp 240w, /site-assets/9086fea51aefc78a.webp 320w, /site-assets/9086fea51aefc78a.webp 328w, /site-assets/9086fea51aefc78a.webp 492w, /site-assets/9086fea51aefc78a.webp 656w, /site-assets/9086fea51aefc78a.webp 1200w, /site-assets/9086fea51aefc78a.webp 1920w, /site-assets/9086fea51aefc78a.webp 2048w, /site-assets/9086fea51aefc78a.webp 3840w" src="/site-assets/9086fea51aefc78a.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Break Your Brain</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 8.9</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="SingleGame_descriptionContainer__qSkzc">
        <div className="SingleGame_leftFromDescriptionGames__BgJyY">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/solitaire-crime-stories">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/01c9266117f3e1b6.webp" srcSet="/site-assets/01c9266117f3e1b6.webp 160w, /site-assets/c1a698cbc7af91dd.webp 240w, /site-assets/1d1cd3021677fe51.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Solitaire Crime Stories" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Solitaire Crime Stories</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/my-parking-lot">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/a9d36bde1226934d.webp" srcSet="/site-assets/a9d36bde1226934d.webp 160w, /site-assets/cd9e05aebbbedbe1.webp 240w, /site-assets/d3c71f56212afa6a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="My Parking Lot" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">My Parking Lot</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/wood-blocks-jam">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/f502a1de268a5eae.webp" srcSet="/site-assets/f502a1de268a5eae.webp 160w, /site-assets/db09fdf03c821f0e.webp 240w, /site-assets/7ba02a4435fb7db3.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wood Blocks Jam" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Wood Blocks Jam</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/trollface-quest-horror-3">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d82b219f8394e212.webp" srcSet="/site-assets/d82b219f8394e212.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Trollface Quest: Horror 3" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Trollface Quest: Horror 3</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/monopoly-online">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/5cc4515b324a6dec.webp" srcSet="/site-assets/5cc4515b324a6dec.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Monopoly Online" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Monopoly Online</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 6.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/hidden-object-my-hotel">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/8c7f2b16cb48f7f0.webp" srcSet="/site-assets/8c7f2b16cb48f7f0.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hidden Object: My Hotel" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hidden Object: My Hotel</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/good-sort-master">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/1629e81734d64afb.webp" srcSet="/site-assets/1629e81734d64afb.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Good Sort Master: Triple Match" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Good Sort Master: Triple Match</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/word-duel">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3c5437f5f56a3c09.webp" srcSet="/site-assets/3c5437f5f56a3c09.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Word Duel" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Word Duel</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
        </div>
        <div className="SingleGame_descriptionBlock__n_gYf">
          <div className="Description_container__DtbvL">
            <div className="Description_header__yjQhT">
              <div className="Description_headerCategoryWrap__ZBS5r">
                <div className="Description_categoryBlock__oDiTU">
                  <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">Puzzle</a>
                  <span>/</span>
                  <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Match 3" data-text="Match 3" href="/tags/match-3" target="_self">Match 3</a>
                </div>
              </div>
              <div className="Description_headerLikesWrap__0T7cu">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>8</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>5</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Dislike</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="Description_rightLayout__IEQ_O">
                <button className="Description_shareBlock__rvifS" type="button">
                  <span className="Description_shareSvgWr__rLFXI">
                    <svg className="Description_icon__53G1k" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.9977 13.1249C14.6609 13.1248 14.3277 13.1929 14.0181 13.3252C13.7084 13.4574 13.4288 13.6511 13.1961 13.8945L7.41484 10.6417C7.52683 10.2212 7.52683 9.77867 7.41484 9.35813L13.1961 6.10539C13.6171 6.54185 14.1827 6.80985 14.7871 6.85917C15.3915 6.9085 15.9932 6.73577 16.4794 6.37334C16.9655 6.01091 17.3029 5.48365 17.4282 4.89034C17.5536 4.29703 17.4583 3.67838 17.1602 3.15028C16.8622 2.62218 16.3818 2.22088 15.8091 2.02155C15.2364 1.82222 14.6106 1.83853 14.0491 2.06744C13.4875 2.29635 13.0287 2.72215 12.7586 3.26506C12.4885 3.80797 12.4256 4.43075 12.5816 5.01672L6.80039 8.26946C6.45505 7.90939 6.00989 7.66088 5.52216 7.5559C5.03443 7.45092 4.52644 7.49426 4.06355 7.68036C3.60066 7.86646 3.20404 8.1868 2.9247 8.60017C2.64536 9.01353 2.49609 9.50102 2.49609 9.99992C2.49609 10.4988 2.64536 10.9863 2.9247 11.3997C3.20404 11.8131 3.60066 12.1334 4.06355 12.3195C4.52644 12.5056 5.03443 12.5489 5.52216 12.4439C6.00989 12.339 6.45505 12.0905 6.80039 11.7304L12.5816 14.9831C12.4476 15.4878 12.4749 16.0217 12.6598 16.51C12.8446 16.9983 13.1777 17.4165 13.6124 17.7059C14.047 17.9953 14.5613 18.1413 15.0831 18.1235C15.605 18.1057 16.1081 17.9249 16.522 17.6066C16.9359 17.2883 17.2397 16.8483 17.3908 16.3486C17.542 15.8488 17.5328 15.3142 17.3647 14.8199C17.1966 14.3256 16.8779 13.8963 16.4534 13.5923C16.0288 13.2883 15.5198 13.1249 14.9977 13.1249Z" fill="currentColor" />
                    </svg>
                    <svg className="Description_shareColorSvg__Xl8QG" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.9977 13.1249C14.6609 13.1248 14.3277 13.1929 14.0181 13.3252C13.7084 13.4574 13.4288 13.6511 13.1961 13.8945L7.41484 10.6417C7.52683 10.2212 7.52683 9.77867 7.41484 9.35813L13.1961 6.10539C13.6171 6.54185 14.1827 6.80985 14.7871 6.85917C15.3915 6.9085 15.9932 6.73577 16.4794 6.37334C16.9655 6.01091 17.3029 5.48365 17.4282 4.89034C17.5536 4.29703 17.4583 3.67838 17.1602 3.15028C16.8622 2.62218 16.3818 2.22088 15.8091 2.02155C15.2364 1.82222 14.6106 1.83853 14.0491 2.06744C13.4875 2.29635 13.0287 2.72215 12.7586 3.26506C12.4885 3.80797 12.4256 4.43075 12.5816 5.01672L6.80039 8.26946C6.45505 7.90939 6.00989 7.66088 5.52216 7.5559C5.03443 7.45092 4.52644 7.49426 4.06355 7.68036C3.60066 7.86646 3.20404 8.1868 2.9247 8.60017C2.64536 9.01353 2.49609 9.50102 2.49609 9.99992C2.49609 10.4988 2.64536 10.9863 2.9247 11.3997C3.20404 11.8131 3.60066 12.1334 4.06355 12.3195C4.52644 12.5056 5.03443 12.5489 5.52216 12.4439C6.00989 12.339 6.45505 12.0905 6.80039 11.7304L12.5816 14.9831C12.4476 15.4878 12.4749 16.0217 12.6598 16.51C12.8446 16.9983 13.1777 17.4165 13.6124 17.7059C14.047 17.9953 14.5613 18.1413 15.0831 18.1235C15.605 18.1057 16.1081 17.9249 16.522 17.6066C16.9359 17.2883 17.2397 16.8483 17.3908 16.3486C17.542 15.8488 17.5328 15.3142 17.3647 14.8199C17.1966 14.3256 16.8779 13.8963 16.4534 13.5923C16.0288 13.2883 15.5198 13.1249 14.9977 13.1249Z" fill="url(#paint0_linear_637_4982)" />
                      <defs>
                        <linearGradient id="paint0_linear_637_4982" x1="3.85495" y1="5.82751" x2="16.7215" y2="6.79034" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#3D63CD" />
                          <stop offset="1" stopColor="#6424DB" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                  <span className="Description_label__KFclw" data-text="Share">Share</span>
                </button>
                <div className="Description_votesBlock__M2l6n">
                  <svg className="Description_icon__53G1k" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#star-new-lg_svg__a)">
                      <path d="m6.87 6.117-5.316.77-.095.02a.833.833 0 0 0-.366 1.403l3.851 3.75-.908 5.295-.01.092a.834.834 0 0 0 1.22.786l4.754-2.5 4.744 2.5.084.039a.833.833 0 0 0 1.126-.917l-.909-5.296 3.853-3.75.066-.07a.833.833 0 0 0-.528-1.35l-5.317-.772L10.743 1.3a.833.833 0 0 0-1.495 0L6.87 6.117Z" fill="currentColor" />
                    </g>
                    <defs>
                      <clipPath id="star-new-lg_svg__a">
                        <path fill="currentColor" d="M0 0h20v20H0z" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="Description_label__KFclw">6.1</span>
                  <span className="Description_subLabel__TYkW7">13 votes</span>
                </div>
              </div>
            </div>
            <h1 className="Description_gameTitle__idxip">Fishing Duels</h1>
            <div className="Description_categoryBlock__oDiTU Description_categoryBlockBelowTitle__r2JEL">
              <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">Puzzle</a>
              <span>/</span>
              <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Match 3" data-text="Match 3" href="/tags/match-3" target="_self">Match 3</a>
            </div>
            <div className="Description_textDescription__sQZF_ Description_collapsed__yB_gl">
              <p>Compete for bragging rights of being THE master angler in<strong>{" "}</strong>Fishing Duels, a “<em>match-3</em>” online multiplayer game. Play against a friend or other aspiring fishermen worldwide in this thrilling puzzle game. Think ahead, line up combos, and use unique abilities to turn the tides of a duel, even in seemingly hopeless situations.</p>
              <h2>
                <strong>How to play Fishing Duels?</strong>
              </h2>
              <p>The win condition in Fishing Duels is to be the first to catch a predetermined amount of fish. You can do it the obvious way, by lining up three or more fish tiles vertically or horizontally. After the usually plentiful start, as you’ve snatched some fish effortlessly, you ought to consider a more strategic approach. The first thing to note is that if you line up more than three identical tiles in a row or column, you earn an extra turn, so you might want to keep an eye out for those whenever available.</p>
              <p>Some fish are worth more than others, so make sure to match the ones marked with “+3” first. When there's no easy catch in sight, notice that other items on the board, such as fishing nets, poles, bobbers, or worm bait, once collected in certain quantities, allow you to use special abilities. If timed right, these can prove to be very powerful — the “<em>net”</em> ability, for example, will instantly seize all the fish available on the board. You can also “<em>attack”</em> your rival to deplete their cache, add more fish to the puzzle, or even plunder your foes!</p>
              <h2>
                <strong>What are the controls for Fishing Duels?</strong>
              </h2>
              <p>You can play Fishing Duels on your phone, tablet, or PC. Simply click on the icon you want to move, then click on the adjacent tile to match 3 identical tiles.</p>
              <h2>
                <strong>Features</strong>
              </h2>
              <ul>
                <li>Progression through levels for more challenging duels</li>
                <li>Player profile and achievements</li>
                <li>Monthly, weekly and daily leaderboards</li>
              </ul>
            </div>
            <button className="Description_readMore__kXaxE" type="button" aria-expanded="false">Read more</button>
          </div>
          <div className="AboutGame_container__qsWTk">
            <div className="AboutGame_rightSidebarSmallBanner__TmMoZ">
              <div style={{ margin: "0px auto", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ margin: "0px auto", display: "flex", flexDirection: "column", justifyContent: "center", width: "100%" }} id="wgAdPlacement_2" />
              </div>
            </div>
            <div className="AboutGame_infoContainer__aGl2T">
              <div className="AboutGame_infoItems___XtPG">
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Release date</p>
                  <p className="AboutGame_value__PMQmF">March 2023</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Developer</p>
                  <p className="AboutGame_value__PMQmF">GameDistribution</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Platform</p>
                  <p className="AboutGame_value__PMQmF">All devices</p>
                </div>
              </div>
              <div className="AboutGame_tags__eiMS_">
                <p className="AboutGame_title__aexEa">Tags</p>
                <div className="AboutGame_tagsWrapper__Fx3Ce">
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/match-3">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Match 3" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/1758c121fe25f3c5.png 1x" src="/site-assets/1758c121fe25f3c5.png" />
                    <p className="TagCard_name__rklaa">Match 3</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/multiplayer">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Multiplayer" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/fe84e5592df8c409.webp 1x" src="/site-assets/fe84e5592df8c409.webp" />
                    <p className="TagCard_name__rklaa">Multiplayer</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/fishing">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Fishing" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/4c3baabb9891d1a6-958e7b0484be25cbb35182aff5810834.png 1x" src="/site-assets/4c3baabb9891d1a6-958e7b0484be25cbb35182aff5810834.png" />
                    <p className="TagCard_name__rklaa">Fishing</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <section className="RelatedGames_container__Aijbd" aria-labelledby="related-games-heading">
            <h2 className="RelatedGames_title__qxhj_" id="related-games-heading">Games like Fishing Duels</h2>
            <p className="RelatedGames_intro__TTST3">More Match 3 and Puzzle games to play next, straight in the browser.</p>
            <ul className="RelatedGames_list__fAhHK">
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/veck-io">Veck.io</a>
                <span className="RelatedGames_meta__f5r2S">.IO · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/bloxd-io">Bloxd.io</a>
                <span className="RelatedGames_meta__f5r2S">.IO · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/2v2-io">2v2.io</a>
                <span className="RelatedGames_meta__f5r2S">.IO · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/fortzone-battle-royale">Fortzone Battle Royale</a>
                <span className="RelatedGames_meta__f5r2S">Shooting · 9.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/soccer-bros">Soccer Bros</a>
                <span className="RelatedGames_meta__f5r2S">Sports · 9.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/footix-io">Footix.io</a>
                <span className="RelatedGames_meta__f5r2S">Sports · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/truck-driver-snowy-roads">Truck Driver: Snowy Roads</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/kogama-longest-stairs">Kogama Longest Stairs</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 6.8/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/squadblast">SquadBlast</a>
                <span className="RelatedGames_meta__f5r2S">Action · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/gardenescape">GardenEscape</a>
                <span className="RelatedGames_meta__f5r2S">Clicker · 8.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/tomb-of-the-mask">Tomb Of The Mask</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/granny-2-original">Granny 2 Original</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/the-visitor">The Visitor</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/sandspiel">Sandspiel</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/word-hurdle-unlimited">Word Hurdle Unlimited</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 8.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/break-your-brain">Break Your Brain</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 8.9/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/mosaic-puzzle-art">Mosaic Puzzle Art</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/hello-kitty-ferris-wheel-friends">Hello Kitty: Ferris Wheel Friends</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 7.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/catch-the-bear">Catch the Bear</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 5.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/mahjong-magic-islands">Mahjong Magic Islands</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/canuckle">Canuckle</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/word-waffle">Word Waffle</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/text-talk">Text Talk</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/forest-match">Forest Match</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle</span>
              </li>
            </ul>
          </section>
        </div>
        <div className="SingleGame_rightFromDescriptionGames__3zlB2">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/red-escape">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/7a42a0140dc41ff9.webp" srcSet="/site-assets/7a42a0140dc41ff9.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Red Escape" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Red Escape</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mahjong-shanghai-dynasty">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/18022f85f98a7a97.webp" srcSet="/site-assets/18022f85f98a7a97.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mahjong Shanghai Dynasty" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mahjong Shanghai Dynasty</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/trollface-quest-usa">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/bedd2665a0e9af9e.webp" srcSet="/site-assets/bedd2665a0e9af9e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="TrollFace Quest: USA" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">TrollFace Quest: USA</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mahjong-dark-dimensions">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e66fea08ce9ba4ba.webp" srcSet="/site-assets/e66fea08ce9ba4ba.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mahjong Dark Dimensions" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mahjong Dark Dimensions</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mathler">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0c69e080129e2955.webp" srcSet="/site-assets/0c69e080129e2955.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mathler" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mathler</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/pool-party">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d3d9a38f414093ce.webp" srcSet="/site-assets/d3d9a38f414093ce.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pool Party" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Pool Party</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/air-traffic-control">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d842fd43de7d4d19.webp" srcSet="/site-assets/d842fd43de7d4d19.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Air Traffic Control" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Air Traffic Control</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/scopa">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3fa9ba90f0311024.webp" srcSet="/site-assets/3fa9ba90f0311024.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Scopa" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Scopa</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/vega-mix-2-adventure">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3319cca899b752f4.webp" srcSet="/site-assets/3319cca899b752f4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Vega Mix 2: Adventure" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Vega Mix 2: Adventure</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fruit-flip">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/558093071f67bb74.webp" srcSet="/site-assets/558093071f67bb74.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fruit Flip" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Fruit Flip</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/2048-in-flasks">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/8a5f5702f0ef7565.webp" srcSet="/site-assets/8a5f5702f0ef7565.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="2048 in Flasks" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">2048 in Flasks</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/spellie">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3f43413139f73e16.webp" srcSet="/site-assets/3f43413139f73e16.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Spellie" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Spellie</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/hexa-master-3d-sort-puzzle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d71235537b877bad.webp" srcSet="/site-assets/d71235537b877bad.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hexa Master 3D: Sort Puzzle" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hexa Master 3D: Sort Puzzle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/bubble-sorting">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/fae794da54698c30.webp" srcSet="/site-assets/fae794da54698c30.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Bubble Sorting" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Bubble Sorting</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/get-a-screw-puzzle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/eb752edccf1e7bf6.webp" srcSet="/site-assets/eb752edccf1e7bf6.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Get a Screw: Puzzle!" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Get a Screw: Puzzle!</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 3.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/yeezle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/66d769cbb1285bd5.webp" srcSet="/site-assets/66d769cbb1285bd5.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Yeezle" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Yeezle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
        </div>
      </div>
      <div className="SingleGame_likedGames__AmYHF" style={{ width: "1336px" }}>
        <div className="MultiRowGameSlider_container__80OAB">
          <div className="MultiRowGameSlider_controls__zXGwV">
            <a className="NavLink_link__TbASG" aria-label="Trending now" data-text="Trending now" href="/categories/popular" target="_self">
              <h2 className="MultiRowGameSlider_multiRowSliderTitle__pgwtd">Trending now</h2>
            </a>
            <a className="NavLink_link__TbASG MultiRowGameSlider_seeAll__5db3f" data-text="See all" href="/categories/popular" target="_self">
              <p>See all</p>
            </a>
          </div>
          <div className="MultiRowGameSlider_gameCarouselWrapperNavigation__Uuk_t">
            <button className="SliderArrow_slideArrow__cXoHU MultiRowGameSlider_arrow__yiahu SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18" aria-label="Previous games">
              <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="SliderArrow_slideArrow__cXoHU MultiRowGameSlider_arrow__yiahu SliderArrow_nextBtn__nmad_" aria-label="Next games">
              <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="keen-slider MultiRowGameSlider_gameCarouselContainer__0RjmP MultiRowGameSlider_extraResolution__m88hV" style={{ paddingLeft: "0px" }}>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_firstSlide__XUa2n" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(0px, 0px, 0px)" }} id="0">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/flip-duel">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/161f8361b85cd20e.webp" srcSet="/site-assets/161f8361b85cd20e.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Flip Duel" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Flip Duel</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Sports</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/fashion-fiesta">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/6b2137a9d95697f1.webp" srcSet="/site-assets/6b2137a9d95697f1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fashion Fiesta" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Fashion Fiesta</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Beauty</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/snakearea-io">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/29730b9e9d15d04d.webp" srcSet="/site-assets/29730b9e9d15d04d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SnakeArea.io" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">SnakeArea.io</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">.IO</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/paint-or-hunt">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/84d9f891ee7b7fb9.webp" srcSet="/site-assets/84d9f891ee7b7fb9.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Paint or Hunt" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Paint or Hunt</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Casual</span>
                          <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/pizza-tower">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/34f25a363b4eea55.webp" srcSet="/site-assets/34f25a363b4eea55.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pizza Tower" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Pizza Tower</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(8px, 0px, 0px)" }} id="1">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/slope">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/a907b0ce61549e06.webp" srcSet="/site-assets/a907b0ce61549e06.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Slope" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Slope</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Arcade</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/a-shedletsky-pov">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/ea1fa5736bd44e70.webp" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">A Shedletsky POV</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Casual</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/race-survival-arena-king">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Race Survival: Arena King</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Driving</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/a73c22a4ca3d083a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Traffic Jam 3D</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Driving</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/5a2922ea540b0599.webp" srcSet="/site-assets/5a2922ea540b0599.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift Hunters" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Drift Hunters</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Driving</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(16px, 0px, 0px)" }} id="2">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/e0271dbdd1934a37.webp" srcSet="/site-assets/e0271dbdd1934a37.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Moto X3M Original" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Moto X3M Original</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u">
                    <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                      <span>Hot</span>
                      <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                    </div>
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/obby-world-squid-escape">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/733debdec1e34678.webp" srcSet="/site-assets/733debdec1e34678.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Obby World: Squid Escape" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Obby World: Squid Escape</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/granny">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/90dcd3db80695c06.webp" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/6b9b1882cd6674a2.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Granny</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Adventure</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/wacky-flip">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/c6a416654eaa0251.webp" srcSet="/site-assets/c6a416654eaa0251.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wacky Flip" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Wacky Flip</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Sports</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys-2">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/323be2eb83d31573.webp" srcSet="/site-assets/323be2eb83d31573.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's 2" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Five Nights at Freddy's 2</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_lastSlide__D7s4a" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(24px, 0px, 0px)" }} id="3">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/basket-random">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/8738ccad54ddb001.webp" srcSet="/site-assets/8738ccad54ddb001.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Basket Random" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Basket Random</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Sports</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/snow-rider-3d">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b0516137ded5bb09.webp" srcSet="/site-assets/b0516137ded5bb09.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snow Rider 3D" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Snow Rider 3D</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/run-3">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/1badeff19a0fea8e.webp" srcSet="/site-assets/1badeff19a0fea8e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Run 3" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Run 3</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/veck-io">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/0e89b0b34320dac1.webp" srcSet="/site-assets/0e89b0b34320dac1.webp 160w, /site-assets/815c4f312b88490b.webp 240w, /site-assets/6a1737c9daa39926.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Veck.io" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Veck.io</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">.IO</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/get-yoked">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/080b93c470778100.webp" srcSet="/site-assets/080b93c470778100.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GET YOKED" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">GET YOKED</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Sports</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(32px, 0px, 0px)" }} id="4">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(40px, 0px, 0px)" }} id="5">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(48px, 0px, 0px)" }} id="6">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(56px, 0px, 0px)" }} id="7">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(64px, 0px, 0px)" }} id="8">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(72px, 0px, 0px)" }} id="9">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(80px, 0px, 0px)" }} id="10" />
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(88px, 0px, 0px)" }} id="11" />
              <div className="MultiRowGameSlider_seeAllBtn__vcNu_ keen-slider__slide" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(96px, 0px, 0px)" }}>
                <a className="NavLink_link__TbASG MultiRowGameSlider_link__FLlT3" aria-label="See all" data-text="See all" href="/categories/popular" target="_self">
                  <button className="Buttons_button__W2cCA Buttons_rounded__WNp8y" type="button">
                    <p className="">See all</p>
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="SingleGame_rightSidebarBigBanner__8oEEy SingleGame_smallScreensOnly__WeDm6" />
    </div>
  </main>
  <footer>
    <div className="Footer_container__1Z6fg">
      <div className="Footer_logoBlock__JIgnn">
        <a href="/">
          <div className="Logo_logo__H5Fps Footer_logo__Hb7NB">
            <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
            <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
            <span className="Logo_hats___CszJ" style={{ width: "132px", height: "64px" }} aria-hidden="true">
              <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT" data-season-only="halloween">
                <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                    <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  </g>
                  <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
                  <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N" data-season-only="christmas">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                    <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                    <circle cx="21.2" cy="8.6" r="2.3" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX" data-season-only="winter">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                    <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                    <circle cx="12" cy="3.6" r="2.7" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                  <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                  <path className="Logo_hatRib__1odDC" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
                </svg>
              </span>
            </span>
          </div>
        </a>
        <p className="Footer_rights__sAiDl">© 2026 HahaGames. All rights reserved.</p>
      </div>
      <div className="Footer_linksBlock__uGsO3">
        <div className="Footer_links__dHuz3">
          <p className="Footer_linksHeader__RbtL_">Information</p>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="All games" href="/games" target="_blank">
            <p>All games</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Blog" href="/blog" target="_blank">
            <p>Blog</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="About us" href="/about" target="_blank">
            <p>About us</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="How we choose games" href="/editorial-policy" target="_blank">
            <p>How we choose games</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Privacy policy" href="/privacy-policy" target="_blank">
            <p>Privacy policy</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Terms and conditions" href="/terms-and-conditions" target="_blank">
            <p>Terms and conditions</p>
          </a>
        </div>
        <div className="Footer_links__dHuz3">
          <p className="Footer_linksHeader__RbtL_">Support</p>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Contact us" href="/contacts" target="_blank">
            <p>Contact us</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="FAQ" href="/faq" target="_blank">
            <p>FAQ</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="DMCA Requests" href="/dmca" target="_blank">
            <p>DMCA Requests</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Developers" href="/developers" target="_blank">
            <p>Developers</p>
          </a>
          <div className="RequestGame_container__STJjI">
            <p>
              <span>Request a game</span>
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="m6.31 6.535-.393-.043a1.458 1.458 0 0 1-1.3-1.302 83.81 83.81 0 0 1-.285-3.618c-.027-.548.557-.891 1.033-.62l2.356 1.342L9.537.74a.714.714 0 0 1 .928 0l1.816 1.553L14.637.952c.476-.271 1.06.072 1.032.62a83.682 83.682 0 0 1-.284 3.618 1.458 1.458 0 0 1-1.3 1.302l-.393.043c-1.192.13-2.426.265-3.691.265-1.265 0-2.5-.135-3.691-.265Zm-.585 1.733.394.043c1.181.129 2.514.275 3.882.275 1.368 0 2.701-.146 3.882-.275.133-.015.264-.03.394-.043a3.263 3.263 0 0 0 1.889-.872c.121-.115.304-.149.444-.058 1.007.65 1.715 1.711 1.842 2.97.188 1.86.316 3.909.309 5.778-.008 2.073-1.924 3.846-3.679 2.74-1.102-.693-1.688-1.73-1.907-2.751a.377.377 0 0 0-.364-.304H7.19a.377.377 0 0 0-.364.304c-.22 1.02-.805 2.058-1.907 2.752-1.754 1.105-3.67-.668-3.678-2.741-.008-1.87.12-3.918.308-5.778.127-1.259.835-2.32 1.843-2.97.14-.091.322-.057.444.058a3.262 3.262 0 0 0 1.89.872Zm-1.474 3.625c0-.493.4-.892.893-.892h.281v-.281a.893.893 0 0 1 1.786 0V11h.282a.893.893 0 0 1 0 1.786H7.21v.282a.893.893 0 0 1-1.786 0v-.282h-.28a.893.893 0 0 1-.894-.893Zm9.093-1.048c.494 0 .893.4.893.893v.31a.893.893 0 1 1-1.786 0v-.31c0-.493.4-.893.893-.893Z" fill="#868487" />
              </svg>
            </p>
          </div>
        </div>
      </div>
      <nav className="LocaleSwitcher_switcher__qNjSC" aria-label="Language">
        <button className="LocaleSwitcher_button___TNwD LocaleSwitcher_selector__RR3to" aria-expanded="false" aria-haspopup="true" aria-label="Select your language"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="42" height="42" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</button>
        <div className="LocaleSwitcher_popoverWrapper__qj4ht">
          <div className="LocaleSwitcher_popoverContent__7vQ_T">
            <p className="LocaleSwitcher_title__0oJ_4">Select your language</p>
            <ul className="LocaleSwitcher_localesWrapper__Y0elz">
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/game/fishing-duels" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/game/fishing-duels" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/game/fishing-duels" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/game/fishing-duels" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/game/fishing-duels" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/game/fishing-duels" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
              </li>
            </ul>
          </div>
          <div className="LocaleSwitcher_pointer__5qNDY" aria-hidden="true" />
        </div>
      </nav>
    </div>
  </footer>
</div>
</Fragment>}
{activeSlide0 === 2 && <Fragment key={2}>
<a className="LandingTemplate_skipLink__EC_xi" href="#main-content">Skip to games</a>
<header className="Header_container__B7_rr">
  <div className="Header_brand__MZaII">
    <button className="Header_railToggle___M8w_" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">
      <svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}>
        <path d="M3 5h18M3 19h18" />
        <g className="Header_turn__d8hrN">
          <path d="M3 12h8" />
          <path className="Header_pointer__gOtA6" d="M14.5 8.6 20 12l-5.5 3.4z" />
        </g>
      </svg>
    </button>
    <a href="/">
      <div className="Logo_logo__H5Fps">
        <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
        <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
        <span className="Logo_hats___CszJ" style={{ width: "99px", height: "48px" }} aria-hidden="true">
          <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT" data-season-only="halloween">
            <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
              </g>
              <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
              <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
              <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
            </svg>
          </span>
          <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N" data-season-only="christmas">
            <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                <circle cx="21.2" cy="8.6" r="2.3" />
              </g>
              <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
              <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
              <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
            </svg>
          </span>
          <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX" data-season-only="winter">
            <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
              <g className="Logo_hatOutline__wrw_u">
                <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                <circle cx="12" cy="3.6" r="2.7" />
              </g>
              <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
              <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
              <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
              <path className="Logo_hatRib__1odDC" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
              <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
            </svg>
          </span>
        </span>
      </div>
    </a>
  </div>
  <form className="HeaderSearchField_search__UTzvi" role="search">
    <button className="HeaderSearchField_submit__eEBaS" type="submit" tabIndex={-1} aria-label="Search">
      <svg className="HeaderSearchField_decorator__9a0x_" width="17" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g clipPath="url(#search-new_svg__a)">
          <path d="m14.946 14.118-1.92-1.917a6.715 6.715 0 0 0 1.615-4.375 6.749 6.749 0 0 0-6.742-6.742 6.75 6.75 0 0 0-6.743 6.742A6.75 6.75 0 0 0 7.9 14.569c1.51 0 2.906-.5 4.03-1.34l1.957 1.95a.75.75 0 0 0 1.06-1.061ZM2.656 7.826A5.248 5.248 0 0 1 7.9 2.584a5.248 5.248 0 0 1 5.242 5.242 5.249 5.249 0 0 1-5.242 5.243 5.249 5.249 0 0 1-5.243-5.243Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
        </g>
        <defs>
          <clipPath id="search-new_svg__a">
            <path fill="currentColor" transform="translate(.072)" d="M0 0h16v16H0z" />
          </clipPath>
        </defs>
      </svg>
    </button>
    <div className="HeaderSearchField_loaderWrapper__7hiLU" aria-hidden="true">
      <div className="HeaderSearchField_loader__gR_3E" />
    </div>
    <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" {...({ enterkeyhint: "search" } as any)} />
    <span className={"\x73r-only"} role="status" aria-live="polite" />
  </form>
  <div className="Header_actions__r1_pF">
    <div className="ThemeSwitcher_container__v6mmi ThemeSwitcher_changeAnimation__jQppy">
      <button className="ThemeSwitcher_buttons__zP0mj" aria-label="Switch to dark mode">
        <div className="ThemeSwitcher_icon__ZZcQd">
          <svg className="ThemeSwitcher_fill__YwZxt" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 15A7.25 7.25 0 0 1 1 7.75c0-2.937 1.688-5.571 4.3-6.708a.5.5 0 0 1 .658.658c-.3.688-.458 1.57-.458 2.55a6.257 6.257 0 0 0 6.25 6.25c.98 0 1.862-.158 2.55-.458a.5.5 0 0 1 .658.658c-1.137 2.613-3.77 4.3-6.708 4.3Z" fill="currentColor" />
          </svg>
          <svg className="ThemeSwitcher_outline__G8JOe" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 4.25c0-.957.14-1.925.5-2.75-2.388 1.04-4 3.479-4 6.25a6.75 6.75 0 0 0 6.75 6.75c2.771 0 5.21-1.612 6.25-4-.825.36-1.793.5-2.75.5A6.75 6.75 0 0 1 5 4.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="ThemeSwitcher_icon__ZZcQd ThemeSwitcher_active__XGREH">
          <svg className="ThemeSwitcher_fill__YwZxt" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#sunny_svg__a)">
              <path d="M8 3.688A.688.688 0 0 1 7.312 3V1.5a.688.688 0 1 1 1.375 0V3A.688.688 0 0 1 8 3.688Zm0 11.5a.687.687 0 0 1-.688-.688V13a.687.687 0 0 1 1.375 0v1.5a.687.687 0 0 1-.687.688Zm3.536-10.036a.687.687 0 0 1-.487-1.174l1.061-1.06a.688.688 0 0 1 .972.972l-1.06 1.06a.686.686 0 0 1-.486.202Zm-8.132 8.132a.688.688 0 0 1-.486-1.174l1.06-1.06a.688.688 0 1 1 .973.972l-1.061 1.06a.685.685 0 0 1-.486.202ZM14.5 8.687H13a.687.687 0 0 1 0-1.374h1.5a.687.687 0 0 1 0 1.375Zm-11.5 0H1.5a.688.688 0 1 1 0-1.374H3a.688.688 0 0 1 0 1.375Zm9.596 4.597a.687.687 0 0 1-.486-.202l-1.06-1.06a.687.687 0 0 1 .972-.973l1.06 1.061a.687.687 0 0 1-.486 1.174ZM4.464 5.152a.684.684 0 0 1-.486-.201L2.918 3.89a.687.687 0 0 1 .972-.972l1.06 1.06a.688.688 0 0 1-.486 1.174ZM8 11.187a3.187 3.187 0 1 1 0-6.374 3.187 3.187 0 0 1 0 6.375Z" fill="currentColor" />
            </g>
            <defs>
              <clipPath id="sunny_svg__a">
                <path fill="#fff" d="M0 0h16v16H0z" />
              </clipPath>
            </defs>
          </svg>
          <svg className="ThemeSwitcher_outline__G8JOe" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 1.5V3m0 10v1.5m4.596-11.096-1.06 1.06m-7.072 7.072-1.06 1.06M14.5 8H13M3 8H1.5m11.096 4.596-1.06-1.06M4.464 4.464l-1.06-1.06M8 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeMiterlimit="10" strokeLinecap="round" />
          </svg>
        </div>
      </button>
    </div>
  </div>
</header>
<div className="LandingTemplate_mainContent__12PQq">
  <div className="Menu_container__ba_5p" id="site-nav">
    <div className="Menu_menuHeader__OGFAb">
      <div className="Menu_topHeader__GJN4H">
        <button className="Menu_back__7i6va" aria-label="Close menu">
          <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
    <div className="Menu_itemContainer__gpEeP">
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Home" data-text="Home" href="/" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5fb17ed147fb1c1a-9de6b9e8cf5a2ad642ba3fe4c5d6e76a.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Home</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="History" data-text="History" href="/history" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/71f2487bae576ce1-b16dd991bb559e06197adea37c2bc891.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">History</p>
        </div>
      </a>
      <button className="MenuItem_container__29P70" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 3) % 3); }}>
        <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/a8647cae5af44711-4e049723499dc27a356ef4bf52bbb9de.png\")" } as CSSProperties} />
        <p className="MenuItem_itemName__h_AF5">Random</p>
      </button>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="halloween">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Halloween" data-text="Halloween" href="/tags/halloween" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Halloween</p>
          </div>
        </a>
      </div>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="christmas">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Christmas" data-text="Christmas" href="/tags/christmas" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/af1d613764746acd-bc5e5136732fa4733b78ade697306101.png\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Christmas</p>
          </div>
        </a>
      </div>
      <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="winter">
        <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Winter" data-text="Winter" href="/tags/winter" target="_self">
          <div className="MenuItem_container__29P70">
            <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
            <p className="MenuItem_itemName__h_AF5">Winter</p>
          </div>
        </a>
      </div>
      <div className="Divider_divider__wn2K3" />
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label=".IO" data-text=".IO" href="/categories/io" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/ad20e919b2c1dd27-69fc239523f8ea0fe69a1c27e9ccc134.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">.IO</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Action" data-text="Action" href="/categories/action" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/398050cba9adc83b-6ddabeba7c32fbc5101547ebd6b4d130.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Action</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Adventure" data-text="Adventure" href="/categories/adventure" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5cd4ac8fb080c5d0-7b5fd3f3ed65590385f942e53729da55.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Adventure</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Arcade" data-text="Arcade" href="/categories/arcade" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/168572d1f05af6c4-1ef8ab50cce6a34f42aead35b4bc8436.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Arcade</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Beauty" data-text="Beauty" href="/categories/beauty" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b290e0c160bfc337-76624a1463b42d1bed5a516199dfa76a.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Beauty</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Casual" data-text="Casual" href="/categories/casual" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/803c7b53fdd83bc5-b8dd0af9f85a2c0b4f4d43d00d7cdc9e.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Casual</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Clicker" data-text="Clicker" href="/categories/clicker" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/11e6718dc5b8b547-dfa759c8a5830bafa333a33f6763b83e.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Clicker</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Driving" data-text="Driving" href="/categories/driving" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b8248c77b2a79944-bd631e72c9179c17f1fbfc2e65953b60.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Driving</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/f4e261c1342e1b63-cfeb122755144c6bcb2a19bbabc363bc.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Puzzle</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Shooting" data-text="Shooting" href="/categories/shooting" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/12b34440a1242864-870079cb912b25d2ca46961530d68052.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Shooting</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Sports" data-text="Sports" href="/categories/sports" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/fbc95cd489286435-f4a2e0567c2da33e43d2d31b0ec8cf92.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Sports</p>
        </div>
      </a>
      <div className="Divider_divider__wn2K3" />
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Unblocked" data-text="Unblocked" href="/tags/unblocked" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/bc427122ba284be9-f6c102f0d9c16cc44403bce6535447f3.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Unblocked</p>
        </div>
      </a>
      <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Tags" data-text="Tags" href="/tags" target="_self">
        <div className="MenuItem_container__29P70">
          <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/4f48222ae3d164b7-64b08b0d312e535d49c6037c5ca22e3b.png\")" } as CSSProperties} />
          <p className="MenuItem_itemName__h_AF5">Tags</p>
        </div>
      </a>
    </div>
  </div>
  <main className="LandingTemplate_main__vPBHt LandingTemplate_fullHeight__SqU5o" id="main-content" tabIndex={-1}>
    <div className="SingleGame_container__Z98tj">
      <div className="SingleGame_gameBlock__NLr4D">
        <div className="SingleGame_leftGames__sYiU_">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/create-a-ride">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Create-A-Ride" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/9edd196202dd4ccc.webp 320w, /site-assets/9edd196202dd4ccc.webp 328w, /site-assets/9edd196202dd4ccc.webp 492w, /site-assets/9edd196202dd4ccc.webp 656w, /site-assets/9edd196202dd4ccc.webp 1200w, /site-assets/9edd196202dd4ccc.webp 1920w, /site-assets/9edd196202dd4ccc.webp 2048w, /site-assets/9edd196202dd4ccc.webp 3840w" src="/site-assets/9edd196202dd4ccc.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Create-A-Ride</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/papas-taco-mia">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Papa's Taco Mia!" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c9cebf85eceec281.webp 320w, /site-assets/c9cebf85eceec281.webp 328w, /site-assets/c9cebf85eceec281.webp 492w, /site-assets/c9cebf85eceec281.webp 656w, /site-assets/c9cebf85eceec281.webp 1200w, /site-assets/c9cebf85eceec281.webp 1920w, /site-assets/c9cebf85eceec281.webp 2048w, /site-assets/c9cebf85eceec281.webp 3840w" src="/site-assets/c9cebf85eceec281.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Papa's Taco Mia!</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/cargo-skates">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Cargo Skates" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/f076633da1c9a750.webp 320w, /site-assets/f076633da1c9a750.webp 328w, /site-assets/f076633da1c9a750.webp 492w, /site-assets/f076633da1c9a750.webp 656w, /site-assets/f076633da1c9a750.webp 1200w, /site-assets/f076633da1c9a750.webp 1920w, /site-assets/f076633da1c9a750.webp 2048w, /site-assets/f076633da1c9a750.webp 3840w" src="/site-assets/f076633da1c9a750.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Cargo Skates</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/little-alchemy-2">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Little Alchemy 2" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6bc71bf3cd696c83.webp 320w, /site-assets/6bc71bf3cd696c83.webp 328w, /site-assets/6bc71bf3cd696c83.webp 492w, /site-assets/6bc71bf3cd696c83.webp 656w, /site-assets/6bc71bf3cd696c83.webp 1200w, /site-assets/6bc71bf3cd696c83.webp 1920w, /site-assets/6bc71bf3cd696c83.webp 2048w, /site-assets/6bc71bf3cd696c83.webp 3840w" src="/site-assets/6bc71bf3cd696c83.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Little Alchemy 2</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/secret-office-kissing">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Secret Office Kissing" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/1dea10d7195bc9b1.webp 320w, /site-assets/1dea10d7195bc9b1.webp 328w, /site-assets/1dea10d7195bc9b1.webp 492w, /site-assets/1dea10d7195bc9b1.webp 656w, /site-assets/1dea10d7195bc9b1.webp 1200w, /site-assets/1dea10d7195bc9b1.webp 1920w, /site-assets/1dea10d7195bc9b1.webp 2048w, /site-assets/1dea10d7195bc9b1.webp 3840w" src="/site-assets/1dea10d7195bc9b1.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Secret Office Kissing</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-vs-sunday">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="FNF: VS Sunday" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ae9897bf1f4a61db.webp 320w, /site-assets/ae9897bf1f4a61db.webp 328w, /site-assets/ae9897bf1f4a61db.webp 492w, /site-assets/ae9897bf1f4a61db.webp 656w, /site-assets/ae9897bf1f4a61db.webp 1200w, /site-assets/ae9897bf1f4a61db.webp 1920w, /site-assets/ae9897bf1f4a61db.webp 2048w, /site-assets/ae9897bf1f4a61db.webp 3840w" src="/site-assets/ae9897bf1f4a61db.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: VS Sunday</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/cooking-festival">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Cooking Festival" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/76629dabd4cf23d5.webp 320w, /site-assets/76629dabd4cf23d5.webp 328w, /site-assets/76629dabd4cf23d5.webp 492w, /site-assets/76629dabd4cf23d5.webp 656w, /site-assets/76629dabd4cf23d5.webp 1200w, /site-assets/76629dabd4cf23d5.webp 1920w, /site-assets/76629dabd4cf23d5.webp 2048w, /site-assets/76629dabd4cf23d5.webp 3840w" src="/site-assets/76629dabd4cf23d5.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Cooking Festival</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/bubble-shooter-free-2">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Bubble Shooter Free 2" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c305bf4ffed3e24d.webp 320w, /site-assets/c305bf4ffed3e24d.webp 328w, /site-assets/c305bf4ffed3e24d.webp 492w, /site-assets/c305bf4ffed3e24d.webp 656w, /site-assets/c305bf4ffed3e24d.webp 1200w, /site-assets/c305bf4ffed3e24d.webp 1920w, /site-assets/c305bf4ffed3e24d.webp 2048w, /site-assets/c305bf4ffed3e24d.webp 3840w" src="/site-assets/c305bf4ffed3e24d.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Bubble Shooter Free 2</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
        </div>
        <div className="SingleGame_gameFrame__MkHoQ">
          <div className="Frame_container__8_tEP">
            <div className="Frame_gameWrapper__27dNh">
              <div className="Frame_iframeBlockGame__G9LZu" id="iframeBlockGame">
                <div className="Frame_wgAdLayer__JFvAr">
                  <div className="Frame_wgAdGameWrapper__Suwy7" id="gameBlockAdvertisingWGWrapper" />
                </div>
              </div>
            </div>
            <div className="Controls_container__jCI56">
              <p className="Controls_titleBlock__d_IAj">Ice fishing 3D</p>
              <div className="Controls_controls__P2fsw">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>27</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>11</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Dislike</span>
                    </div>
                  </div>
                </div>
                <div className="Controls_controlsButtonBlock__BO6wB">
                  <div className="Tooltip_container__18efG Controls_tooltip__l0WWE">
                    <button className="Controls_shareButton__QCmsw" aria-label="Share">
                      <div className="Controls_shareIcon__TrDdD" />
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Share</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG Controls_tooltip__l0WWE Controls_showTheatreModeBtn__ysGYk">
                    <svg className="Controls_theatreModeIcon__laTtj" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <mask id="theatre-mode_svg__a" fill="#fff">
                        <rect x="0.833" y="3.332" width="18.333" height="13.333" rx="1" />
                      </mask>
                      <rect x="0.833" y="3.332" width="18.333" height="13.333" rx="1" stroke="currentColor" strokeWidth="2.5" mask="url(#theatre-mode_svg__a)" />
                    </svg>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Theatre mode</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <svg className="Controls_fullScreenIcon__2aOqr" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16.875 12.5v4.375H12.5m3.977-.4-4.602-4.6M3.125 7.5V3.125H7.5m-3.977.4 4.602 4.6m4.375-5h4.375V7.5m-.4-3.977-4.6 4.602M7.5 16.875H3.125V12.5m.4 3.977 4.6-4.602" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Full screen</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="SingleGame_underGame__Ly98t">
            <div className="SingleGame_underGameLeft__92NWV">
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_underGameLeftCard__ElLkr">
                <a className="GameCard_link__t5f9a" href="/game/a-shedletsky-pov">
                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/ea1fa5736bd44e70.webp" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">A Shedletsky POV</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_underGameLeftCard__ElLkr">
                <a className="GameCard_link__t5f9a" href="/game/friday-night-funkin">
                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/2209fbd7bd305132.webp" srcSet="/site-assets/2209fbd7bd305132.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Friday Night Funkin'" loading="lazy" decoding="async" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Friday Night Funkin'</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
            </div>
            <div className="SingleGame_underGameWithAd__CECbn">
              <div className="SingleGame_underGameTop__Doryp SingleGame_gameList__bIsPu">
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Traffic Jam 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/a73c22a4ca3d083a.webp 320w, /site-assets/a73c22a4ca3d083a.webp 328w, /site-assets/a73c22a4ca3d083a.webp 492w, /site-assets/a73c22a4ca3d083a.webp 656w, /site-assets/a73c22a4ca3d083a.webp 1200w, /site-assets/a73c22a4ca3d083a.webp 1920w, /site-assets/a73c22a4ca3d083a.webp 2048w, /site-assets/a73c22a4ca3d083a.webp 3840w" src="/site-assets/a73c22a4ca3d083a.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Traffic Jam 3D</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u">
                    <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                      <span>Hot</span>
                      <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                    </div>
                  </div>
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/granny">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Granny" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/6b9b1882cd6674a2.webp 320w, /site-assets/6b9b1882cd6674a2.webp 328w, /site-assets/6b9b1882cd6674a2.webp 492w, /site-assets/6b9b1882cd6674a2.webp 656w, /site-assets/6b9b1882cd6674a2.webp 1200w, /site-assets/6b9b1882cd6674a2.webp 1920w, /site-assets/6b9b1882cd6674a2.webp 2048w, /site-assets/6b9b1882cd6674a2.webp 3840w" src="/site-assets/6b9b1882cd6674a2.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Granny</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Adventure</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u">
                    <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                      <span>Hot</span>
                      <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                    </div>
                  </div>
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/slope">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Slope" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/1ec039368d4f5bfe.webp 320w, /site-assets/1ec039368d4f5bfe.webp 328w, /site-assets/1ec039368d4f5bfe.webp 492w, /site-assets/1ec039368d4f5bfe.webp 656w, /site-assets/1ec039368d4f5bfe.webp 1200w, /site-assets/1ec039368d4f5bfe.webp 1920w, /site-assets/1ec039368d4f5bfe.webp 2048w, /site-assets/1ec039368d4f5bfe.webp 3840w" src="/site-assets/1ec039368d4f5bfe.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Slope</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Arcade</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/2v2-io">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="2v2.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/1368c50064b1d6b7.webp 160w, /site-assets/a22e82f56fbe96f2.webp 240w, /site-assets/bdf110f8623b6111.webp 320w, /site-assets/bdf110f8623b6111.webp 328w, /site-assets/bdf110f8623b6111.webp 492w, /site-assets/bdf110f8623b6111.webp 656w, /site-assets/bdf110f8623b6111.webp 1200w, /site-assets/bdf110f8623b6111.webp 1920w, /site-assets/bdf110f8623b6111.webp 2048w, /site-assets/bdf110f8623b6111.webp 3840w" src="/site-assets/bdf110f8623b6111.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">2v2.io</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">.IO</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/stunt-multiplayer-arena">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Stunt Multiplayer Arena" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/e693cd9cdbc260a3.webp 320w, /site-assets/e693cd9cdbc260a3.webp 328w, /site-assets/e693cd9cdbc260a3.webp 492w, /site-assets/e693cd9cdbc260a3.webp 656w, /site-assets/e693cd9cdbc260a3.webp 1200w, /site-assets/e693cd9cdbc260a3.webp 1920w, /site-assets/e693cd9cdbc260a3.webp 2048w, /site-assets/e693cd9cdbc260a3.webp 3840w" src="/site-assets/e693cd9cdbc260a3.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Stunt Multiplayer Arena</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
              </div>
              <div className="SingleGame_advertisingUnderGameFrame__G9zYV">
                <div style={{ margin: "0px auto", display: "none", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ margin: "0px auto", flexDirection: "column", justifyContent: "center", width: "100%", display: "none" }} id="wgAdPlacement_3">
                    <div style={{ border: "0pt", margin: "auto", textAlign: "center", width: "728px", height: "0px" } as CSSProperties} id="google_ads_iframe_/1002212,22745449664/WGAFC/Hahagames.com/Under_0__container__" />
                  </div>
                </div>
              </div>
              <div className="SingleGame_gameList__bIsPu SingleGame_underGameBottom__cw0gm">
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/dig-out-of-prison">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/a205ac3fe198ec9d.webp" srcSet="/site-assets/a205ac3fe198ec9d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Dig Out of Prison" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Dig Out of Prison</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Adventure</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/raft-life">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/2d85cdaa51993251.webp" srcSet="/site-assets/2d85cdaa51993251.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Raft Life" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Raft Life</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Adventure</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/terraria-online">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/c484c154575f172b.webp" srcSet="/site-assets/c484c154575f172b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Terraria Online" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Terraria Online</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Adventure</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/falling-ballz">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/4c788ca90a7279c8.webp" srcSet="/site-assets/4c788ca90a7279c8.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Falling Ballz" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Falling Ballz</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/cool-kingdom">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/4af5c4e84103824b.webp" srcSet="/site-assets/4af5c4e84103824b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Cool Kingdom" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Cool Kingdom</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Casual</span>
                        <span className="GameCard_captionRating__QOWX9">★ 7.2</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
              </div>
            </div>
          </div>
          <div className="SingleGame_advertisingUnderDescription__CtBrM" />
        </div>
        <div className="SingleGame_rightGames__VLH3x">
          <div className="SingleGame_rightAdsWrapper__Muqh0">
            <div className="SingleGame_rightSidebarBigBanner__8oEEy">
              <div style={{ display: "none", marginTop: "0px", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ marginTop: "0px", flexDirection: "column", justifyContent: "center", width: "100%", display: "none" }} id="wgAdPlacement_1">
                  <div style={{ border: "0pt", margin: "auto", textAlign: "center", width: "300px", height: "0px" } as CSSProperties} id="google_ads_iframe_/1002212,22745449664/WGAFC/Hahagames.com/Right_0__container__" />
                </div>
              </div>
            </div>
            <div className="SingleGame_underBigAds__QLoIY">
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/melon-playground">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Melon Playground" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/778f530158a6fd6f.webp 320w, /site-assets/778f530158a6fd6f.webp 328w, /site-assets/778f530158a6fd6f.webp 492w, /site-assets/778f530158a6fd6f.webp 656w, /site-assets/778f530158a6fd6f.webp 1200w, /site-assets/778f530158a6fd6f.webp 1920w, /site-assets/778f530158a6fd6f.webp 2048w, /site-assets/778f530158a6fd6f.webp 3840w" src="/site-assets/778f530158a6fd6f.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Melon Playground</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/tb-world">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="TB World" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/d574126e727e5f06.webp 320w, /site-assets/d574126e727e5f06.webp 328w, /site-assets/d574126e727e5f06.webp 492w, /site-assets/d574126e727e5f06.webp 656w, /site-assets/d574126e727e5f06.webp 1200w, /site-assets/d574126e727e5f06.webp 1920w, /site-assets/d574126e727e5f06.webp 2048w, /site-assets/d574126e727e5f06.webp 3840w" src="/site-assets/d574126e727e5f06.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">TB World</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/gold-digger-frvr">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Gold Digger FRVR" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/aa5f44b0e03f8ce8.webp 320w, /site-assets/aa5f44b0e03f8ce8.webp 328w, /site-assets/aa5f44b0e03f8ce8.webp 492w, /site-assets/aa5f44b0e03f8ce8.webp 656w, /site-assets/aa5f44b0e03f8ce8.webp 1200w, /site-assets/aa5f44b0e03f8ce8.webp 1920w, /site-assets/aa5f44b0e03f8ce8.webp 2048w, /site-assets/aa5f44b0e03f8ce8.webp 3840w" src="/site-assets/aa5f44b0e03f8ce8.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Gold Digger FRVR</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/pixel-speedrun">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Pixel Speedrun" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/a1fd0aead7360e42.webp 320w, /site-assets/a1fd0aead7360e42.webp 328w, /site-assets/a1fd0aead7360e42.webp 492w, /site-assets/a1fd0aead7360e42.webp 656w, /site-assets/a1fd0aead7360e42.webp 1200w, /site-assets/a1fd0aead7360e42.webp 1920w, /site-assets/a1fd0aead7360e42.webp 2048w, /site-assets/a1fd0aead7360e42.webp 3840w" src="/site-assets/a1fd0aead7360e42.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Pixel Speedrun</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="SingleGame_descriptionContainer__qSkzc">
        <div className="SingleGame_leftFromDescriptionGames__BgJyY">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/fnf-super-mario-bros-funk-mix-dx">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/9c866c531d6cc120.webp" srcSet="/site-assets/9c866c531d6cc120.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Super Mario Bros. Funk Mix DX" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: Super Mario Bros. Funk Mix DX</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/end-of-war">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/db185aaa0f088703.webp" srcSet="/site-assets/db185aaa0f088703.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="End of War" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">End of War</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/the-smurfs-village-cleaning">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/2b7bdde2c48e1421.webp" srcSet="/site-assets/2b7bdde2c48e1421.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="The Smurfs: Village Cleaning" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">The Smurfs: Village Cleaning</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/fnf-salty-s-sunday-night">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/c3ca1635ab5606d8.webp" srcSet="/site-assets/c3ca1635ab5606d8.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Salty's Sunday Night" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: Salty's Sunday Night</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/life-the-game">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/90831a7d697233bd.webp" srcSet="/site-assets/90831a7d697233bd.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Life The Game" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Life The Game</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 5.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/ragdoll-playground">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/6486ec76c8e84647.webp" srcSet="/site-assets/6486ec76c8e84647.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Ragdoll Playground" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Ragdoll Playground</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/idle-lumber-inc">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/5664c1588f13df97.webp" srcSet="/site-assets/5664c1588f13df97.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Idle Lumber Inc" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Idle Lumber Inc</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/fire-ball-and-water-ball-parkour-love-balls">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d34e9947ebcd0170.webp" srcSet="/site-assets/d34e9947ebcd0170.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fire Ball and Water Ball: Parkour Love Balls" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Fire Ball and Water Ball: Parkour Love Balls</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
        </div>
        <div className="SingleGame_descriptionBlock__n_gYf">
          <div className="Description_container__DtbvL">
            <div className="Description_header__yjQhT">
              <div className="Description_headerCategoryWrap__ZBS5r">
                <div className="Description_categoryBlock__oDiTU">
                  <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Casual" data-text="Casual" href="/categories/casual" target="_self">Casual</a>
                  <span>/</span>
                  <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Fishing" data-text="Fishing" href="/tags/fishing" target="_self">Fishing</a>
                </div>
              </div>
              <div className="Description_headerLikesWrap__0T7cu">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>27</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>11</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Dislike</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="Description_rightLayout__IEQ_O">
                <button className="Description_shareBlock__rvifS" type="button">
                  <span className="Description_shareSvgWr__rLFXI">
                    <svg className="Description_icon__53G1k" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.9977 13.1249C14.6609 13.1248 14.3277 13.1929 14.0181 13.3252C13.7084 13.4574 13.4288 13.6511 13.1961 13.8945L7.41484 10.6417C7.52683 10.2212 7.52683 9.77867 7.41484 9.35813L13.1961 6.10539C13.6171 6.54185 14.1827 6.80985 14.7871 6.85917C15.3915 6.9085 15.9932 6.73577 16.4794 6.37334C16.9655 6.01091 17.3029 5.48365 17.4282 4.89034C17.5536 4.29703 17.4583 3.67838 17.1602 3.15028C16.8622 2.62218 16.3818 2.22088 15.8091 2.02155C15.2364 1.82222 14.6106 1.83853 14.0491 2.06744C13.4875 2.29635 13.0287 2.72215 12.7586 3.26506C12.4885 3.80797 12.4256 4.43075 12.5816 5.01672L6.80039 8.26946C6.45505 7.90939 6.00989 7.66088 5.52216 7.5559C5.03443 7.45092 4.52644 7.49426 4.06355 7.68036C3.60066 7.86646 3.20404 8.1868 2.9247 8.60017C2.64536 9.01353 2.49609 9.50102 2.49609 9.99992C2.49609 10.4988 2.64536 10.9863 2.9247 11.3997C3.20404 11.8131 3.60066 12.1334 4.06355 12.3195C4.52644 12.5056 5.03443 12.5489 5.52216 12.4439C6.00989 12.339 6.45505 12.0905 6.80039 11.7304L12.5816 14.9831C12.4476 15.4878 12.4749 16.0217 12.6598 16.51C12.8446 16.9983 13.1777 17.4165 13.6124 17.7059C14.047 17.9953 14.5613 18.1413 15.0831 18.1235C15.605 18.1057 16.1081 17.9249 16.522 17.6066C16.9359 17.2883 17.2397 16.8483 17.3908 16.3486C17.542 15.8488 17.5328 15.3142 17.3647 14.8199C17.1966 14.3256 16.8779 13.8963 16.4534 13.5923C16.0288 13.2883 15.5198 13.1249 14.9977 13.1249Z" fill="currentColor" />
                    </svg>
                    <svg className="Description_shareColorSvg__Xl8QG" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M14.9977 13.1249C14.6609 13.1248 14.3277 13.1929 14.0181 13.3252C13.7084 13.4574 13.4288 13.6511 13.1961 13.8945L7.41484 10.6417C7.52683 10.2212 7.52683 9.77867 7.41484 9.35813L13.1961 6.10539C13.6171 6.54185 14.1827 6.80985 14.7871 6.85917C15.3915 6.9085 15.9932 6.73577 16.4794 6.37334C16.9655 6.01091 17.3029 5.48365 17.4282 4.89034C17.5536 4.29703 17.4583 3.67838 17.1602 3.15028C16.8622 2.62218 16.3818 2.22088 15.8091 2.02155C15.2364 1.82222 14.6106 1.83853 14.0491 2.06744C13.4875 2.29635 13.0287 2.72215 12.7586 3.26506C12.4885 3.80797 12.4256 4.43075 12.5816 5.01672L6.80039 8.26946C6.45505 7.90939 6.00989 7.66088 5.52216 7.5559C5.03443 7.45092 4.52644 7.49426 4.06355 7.68036C3.60066 7.86646 3.20404 8.1868 2.9247 8.60017C2.64536 9.01353 2.49609 9.50102 2.49609 9.99992C2.49609 10.4988 2.64536 10.9863 2.9247 11.3997C3.20404 11.8131 3.60066 12.1334 4.06355 12.3195C4.52644 12.5056 5.03443 12.5489 5.52216 12.4439C6.00989 12.339 6.45505 12.0905 6.80039 11.7304L12.5816 14.9831C12.4476 15.4878 12.4749 16.0217 12.6598 16.51C12.8446 16.9983 13.1777 17.4165 13.6124 17.7059C14.047 17.9953 14.5613 18.1413 15.0831 18.1235C15.605 18.1057 16.1081 17.9249 16.522 17.6066C16.9359 17.2883 17.2397 16.8483 17.3908 16.3486C17.542 15.8488 17.5328 15.3142 17.3647 14.8199C17.1966 14.3256 16.8779 13.8963 16.4534 13.5923C16.0288 13.2883 15.5198 13.1249 14.9977 13.1249Z" fill="url(#paint0_linear_637_4982)" />
                      <defs>
                        <linearGradient id="paint0_linear_637_4982" x1="3.85495" y1="5.82751" x2="16.7215" y2="6.79034" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#3D63CD" />
                          <stop offset="1" stopColor="#6424DB" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                  <span className="Description_label__KFclw" data-text="Share">Share</span>
                </button>
                <button className="EmbedButton_shareBlock__CUOIZ" type="button">
                  <span className="EmbedButton_shareSvgWr__I1t8N">
                    <svg className="EmbedButton_icon__5rqd1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="20" height="20">
                      <path d="M392.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm80.6 120.1c-12.5 12.5-12.5 32.8 0 45.3L562.7 256l-89.4 89.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l112-112c12.5-12.5 12.5-32.8 0-45.3l-112-112c-12.5-12.5-32.8-12.5-45.3 0zm-306.7 0c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3l112 112c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256l89.4-89.4c12.5-12.5 12.5-32.8 0-45.3z" fill="currentColor" />
                    </svg>
                    <svg className="EmbedButton_shareColorSvg__5o4a7" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" width="20" height="20">
                      <defs>
                        <linearGradient id="gradientId" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3d63cd" />
                          <stop offset="100%" stopColor="#6424db" />
                        </linearGradient>
                      </defs>
                      <path d="M392.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm80.6 120.1c-12.5 12.5-12.5 32.8 0 45.3L562.7 256l-89.4 89.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l112-112c12.5-12.5 12.5-32.8 0-45.3l-112-112c-12.5-12.5-32.8-12.5-45.3 0zm-306.7 0c-12.5-12.5-32.8-12.5-45.3 0l-112 112c-12.5 12.5-12.5 32.8 0 45.3l112 112c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256l89.4-89.4c12.5-12.5 12.5-32.8 0-45.3z" fill="url(#gradientId)" />
                    </svg>
                  </span>
                  <span className="EmbedButton_label__W1Qh8" data-text="Embed">Embed</span>
                </button>
                <div className="Description_votesBlock__M2l6n">
                  <svg className="Description_icon__53G1k" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#star-new-lg_svg__a)">
                      <path d="m6.87 6.117-5.316.77-.095.02a.833.833 0 0 0-.366 1.403l3.851 3.75-.908 5.295-.01.092a.834.834 0 0 0 1.22.786l4.754-2.5 4.744 2.5.084.039a.833.833 0 0 0 1.126-.917l-.909-5.296 3.853-3.75.066-.07a.833.833 0 0 0-.528-1.35l-5.317-.772L10.743 1.3a.833.833 0 0 0-1.495 0L6.87 6.117Z" fill="currentColor" />
                    </g>
                    <defs>
                      <clipPath id="star-new-lg_svg__a">
                        <path fill="currentColor" d="M0 0h20v20H0z" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="Description_label__KFclw">7.1</span>
                  <span className="Description_subLabel__TYkW7">38 votes</span>
                </div>
              </div>
            </div>
            <h1 className="Description_gameTitle__idxip">Ice fishing 3D</h1>
            <div className="Description_categoryBlock__oDiTU Description_categoryBlockBelowTitle__r2JEL">
              <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Casual" data-text="Casual" href="/categories/casual" target="_self">Casual</a>
              <span>/</span>
              <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Fishing" data-text="Fishing" href="/tags/fishing" target="_self">Fishing</a>
            </div>
            <div className="Description_textDescription__sQZF_ Description_collapsed__yB_gl">
              <p>Ice fishing 3d is an immersive simulation featuring surprisingly awesome graphics, intuitive controls, captivating gameplay, and rewarding progression. If you’re a fishing enthusiast, this specific activity is definitely on your bucket list, and this game is made so beautifully that you feel almost as if you’re actually standing on a frozen body of water.</p>
              <p>Each fish caught earns you some cash that can be used later on to purchase different baits, rods, drills, and reels. Additionally, when you’ve leveled up enough, there are new fishing areas to unlock and, therefore, different frozen landscapes to explore. Aside from fishing for the pure joy of it, you can participate in tournaments and see how you rank up against formidable AI anglers!</p>
              <h2>How to play Ice fishing 3d</h2>
              <p>Before you cast the line into the hole in thick ice, you must first attach bait to the hook. This step will determine the types of fish you can potentially catch because all of them prefer different foods. When the hook is in the chilling water, you can adjust the depth by clicking on one of two reel buttons marked with up and down arrows.</p>
              <p>When a fish bites, you must timely stop the red line moving across the horizontal slider so it stops on the green (optimal) or blue area to perform a successful <strong>Hook up</strong>. To keep the fish hooked and reel it out, you’ll start to <strong>Pull</strong><em>,</em> but it’s necessary to keep the marker somewhere around the middle of the slider, or you’ll lose the catch.</p>
              <h2>What are the controls for Ice fishing 3d?</h2>
              <p><strong>Click or tap</strong> on the easily discerned buttons to <strong>Hook up</strong> and <strong>Pull</strong><em>{" "}</em>the caught fish out of the water. Use the <strong>WASD keys</strong> or the virtual joystick button to move your character around. The rest of the PC hotkeys are shown in the list below:</p>
              <ul>
                <li><strong>R</strong> — drill a hole</li>
                <li><strong>O</strong> — open shop</li>
                <li><strong>L</strong> — locations</li>
                <li><strong>B</strong> — backpack</li>
              </ul>
              <h2>Features</h2>
              <ul>
                <li>An incredibly immersive ice-fishing simulation</li>
                <li>Awesome 3D graphics, epic SFX, captivating gameplay</li>
                <li>Different locations, reels, rods, baits, and drills</li>
                <li>Rewarding progression and high replayability</li>
              </ul>
            </div>
            <button className="Description_readMore__kXaxE" type="button" aria-expanded="false">Read more</button>
            <div className="StoreButtons_container__jd__l">
              <a className="StoreButtons_link__Om7fI" href="https://play.google.com/store/apps/details?id=com.sit.ribalka" rel="noopener noreferrer" target="_blank">
                <svg width="135" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#google-play-btn_svg__a)">
                    <path fillRule="evenodd" clipRule="evenodd" d="M129.998 40H5.002A5.015 5.015 0 0 1 0 35V5c0-2.756 2.245-5 5.002-5h124.996A5.01 5.01 0 0 1 135 5v30c0 2.746-2.248 5-5.002 5Z" fill="#000" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M129.998.8c2.312 0 4.205 1.888 4.205 4.2v30c0 2.312-1.88 4.2-4.205 4.2H5.002A4.213 4.213 0 0 1 .797 35V5c0-2.312 1.88-4.2 4.205-4.2h124.996Zm0-.8H5.002A5.015 5.015 0 0 0 0 5v30c0 2.756 2.245 5 5.002 5h124.996A5.01 5.01 0 0 0 135 35V5c0-2.746-2.248-5-5.002-5Z" fill="#A6A6A6" />
                    <path d="M71.12 13.232c-.902 0-1.662-.317-2.263-.94a3.209 3.209 0 0 1-.914-2.294c0-.91.308-1.681.914-2.292.598-.624 1.358-.94 2.26-.94.891 0 1.651.316 2.262.94.606.63.914 1.401.914 2.292-.01.912-.318 1.683-.914 2.291-.598.629-1.358.943-2.26.943Zm-26.825 0a3.136 3.136 0 0 1-2.273-.928c-.62-.613-.936-1.389-.936-2.304 0-.915.315-1.69.936-2.304.614-.616 1.379-.928 2.273-.928.437 0 .861.087 1.269.264.4.173.725.407.966.694l.06.072-.674.663-.07-.082c-.38-.454-.888-.676-1.561-.676-.601 0-1.125.215-1.557.639-.435.426-.656.985-.656 1.66 0 .676.22 1.235.655 1.661.433.424.957.639 1.558.639.64 0 1.18-.215 1.6-.639.247-.249.401-.598.456-1.04h-2.158v-.932h3.084l.013.085c.022.157.044.319.044.468 0 .86-.258 1.556-.77 2.07-.58.609-1.34.918-2.26.918ZM79.96 13.1h-.95l-2.914-4.681.025.843v3.835h-.951V6.9h1.085l.03.048 2.74 4.409-.026-.84V6.9h.962v6.2Zm-15.988 0h-.964V7.833h-1.671V6.9h4.303v.933h-1.67V13.1h.002Zm-3.42 0h-.961V6.9h.96v6.2Zm-5.402 0h-.961V7.833h-1.671V6.9h4.303v.933h-1.67V13.1Zm-3.24-.01h-3.686V6.9h3.685v.933h-2.722v1.7h2.456v.923h-2.456v1.701h2.722v.933Zm17.652-1.44c.43.432.951.65 1.557.65.624 0 1.133-.213 1.557-.65.422-.423.636-.98.636-1.65 0-.67-.213-1.23-.633-1.65a2.126 2.126 0 0 0-1.557-.65c-.624 0-1.133.213-1.555.65-.422.423-.636.98-.636 1.65 0 .67.211 1.23.631 1.65Z" fill="#fff" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M67.853 21.756c-2.347 0-4.25 1.788-4.25 4.254 0 2.444 1.915 4.254 4.25 4.254 2.347 0 4.25-1.8 4.25-4.254 0-2.466-1.903-4.254-4.25-4.254Zm0 6.823c-1.284 0-2.39-1.068-2.39-2.579 0-1.534 1.108-2.578 2.39-2.578 1.284 0 2.389 1.044 2.389 2.578.002 1.521-1.105 2.579-2.39 2.579Zm-9.271-6.823c-2.347 0-4.25 1.788-4.25 4.254 0 2.444 1.915 4.254 4.25 4.254 2.347 0 4.25-1.8 4.25-4.254 0-2.466-1.906-4.254-4.25-4.254Zm0 6.823c-1.284 0-2.39-1.068-2.39-2.579 0-1.534 1.108-2.578 2.39-2.578 1.284 0 2.389 1.044 2.389 2.578 0 1.521-1.105 2.579-2.39 2.579ZM47.55 23.055v1.8h4.304c-.132 1.01-.465 1.756-.974 2.267-.63.634-1.604 1.322-3.32 1.322-2.645 0-4.714-2.145-4.714-4.8 0-2.656 2.069-4.801 4.714-4.801 1.428 0 2.468.566 3.24 1.29l1.272-1.278c-1.073-1.032-2.5-1.823-4.502-1.823-3.629 0-6.673 2.968-6.673 6.602 0 3.643 3.042 6.6 6.673 6.6 1.96 0 3.43-.643 4.592-1.855 1.184-1.19 1.56-2.868 1.56-4.222 0-.421-.033-.8-.1-1.122h-6.075c.003-.003.003.02.003.02Zm45.123 1.401c-.355-.955-1.428-2.71-3.628-2.71-2.18 0-3.994 1.723-3.994 4.254 0 2.39 1.793 4.254 4.205 4.254 1.937 0 3.065-1.19 3.53-1.887l-1.439-.968c-.477.71-1.14 1.177-2.081 1.177-.951 0-1.617-.434-2.059-1.29l5.665-2.356c0 .003-.199-.474-.199-.474Zm-5.776 1.422c-.045-1.643 1.271-2.479 2.212-2.479.743 0 1.361.367 1.573.9l-3.785 1.579ZM82.295 30h1.86V17.501h-1.86v12.5Zm-3.055-7.3h-.067c-.42-.5-1.217-.954-2.235-.954-2.114 0-4.061 1.867-4.061 4.267 0 2.388 1.937 4.234 4.06 4.234 1.006 0 1.816-.456 2.236-.968h.067v.611c0 1.624-.864 2.5-2.258 2.5-1.14 0-1.847-.824-2.135-1.512l-1.617.678c.464 1.122 1.703 2.511 3.75 2.511 2.18 0 4.028-1.289 4.028-4.433V22H79.25v.7h-.01Zm-2.136 5.879c-1.284 0-2.357-1.078-2.357-2.567 0-1.5 1.073-2.588 2.357-2.588 1.272 0 2.258 1.1 2.258 2.588.012 1.49-.984 2.567-2.258 2.567ZM101.383 17.5h-4.448v12.5h1.86v-4.734h2.591c2.058 0 4.082-1.499 4.082-3.878s-2.016-3.888-4.085-3.888Zm.055 6.02h-2.645v-4.289h2.645c1.393 0 2.18 1.155 2.18 2.145 0 .98-.797 2.144-2.18 2.144Zm11.486-1.788c-1.351 0-2.744.601-3.32 1.91l1.649.689c.355-.689 1.005-.923 1.693-.923.964 0 1.938.579 1.96 1.611v.132c-.333-.19-1.063-.479-1.937-.479-1.781 0-3.586.978-3.586 2.81 0 1.68 1.46 2.756 3.087 2.756 1.249 0 1.937-.566 2.366-1.222h.067v.968h1.794v-4.788c0-2.23-1.65-3.464-3.773-3.464Zm-.233 6.846c-.609 0-1.461-.3-1.461-1.068 0-.967 1.063-1.334 1.97-1.334.819 0 1.207.177 1.694.422a2.243 2.243 0 0 1-2.203 1.98ZM123.238 22l-2.136 5.422h-.067L118.822 22h-2.001l3.32 7.579-1.892 4.212h1.937L125.295 22h-2.057Zm-16.744 8h1.86V17.501h-1.86v12.5Z" fill="#fff" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M10.392 7.534c-.288.311-.454.788-.454 1.411v22.112c0 .624.166 1.1.464 1.4l.077.067 12.338-12.39v-.276L10.47 7.466l-.077.068Z" fill="url(#google-play-btn_svg__b)" />
                    <path fillRule="evenodd" clipRule="evenodd" d="m26.922 24.277-4.115-4.132v-.29l4.115-4.132.09.055 4.867 2.778c1.393.788 1.393 2.09 0 2.888l-4.868 2.778-.09.055Z" fill="url(#google-play-btn_svg__c)" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M27.01 24.222 22.806 20 10.39 32.466c.454.49 1.217.544 2.068.068l14.551-8.312Z" fill="url(#google-play-btn_svg__d)" />
                    <path fillRule="evenodd" clipRule="evenodd" d="m27.01 15.778-14.55-8.3c-.852-.488-1.617-.42-2.07.068L22.807 20l4.204-4.222Z" fill="url(#google-play-btn_svg__e)" />
                    <path opacity="0.2" fillRule="evenodd" clipRule="evenodd" d="m26.921 24.132-14.452 8.245c-.807.466-1.527.434-1.992.01l-.077.077.077.067c.465.422 1.185.457 1.992-.01l14.551-8.299-.099-.09Z" fill="#000" />
                    <path opacity="0.12" fillRule="evenodd" clipRule="evenodd" d="m31.878 21.3-4.97 2.832.09.09 4.867-2.778c.698-.4 1.04-.923 1.04-1.444-.041.479-.396.933-1.027 1.3Z" fill="#000" />
                    <path opacity="0.25" fillRule="evenodd" clipRule="evenodd" d="M12.46 7.624 31.88 18.7c.63.357.985.823 1.04 1.3 0-.522-.343-1.046-1.04-1.445L12.46 7.48c-1.393-.8-2.523-.132-2.523 1.466v.145c0-1.601 1.13-2.257 2.524-1.466Z" fill="#fff" />
                  </g>
                  <defs>
                    <linearGradient id="google-play-btn_svg__b" x1="21.71" y1="8.707" x2="1.936" y2="13.954" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00A0FF" />
                      <stop offset="0.007" stopColor="#00A1FF" />
                      <stop offset="0.26" stopColor="#00BEFF" />
                      <stop offset="0.512" stopColor="#00D2FF" />
                      <stop offset="0.76" stopColor="#00DFFF" />
                      <stop offset="1" stopColor="#00E3FF" />
                    </linearGradient>
                    <linearGradient id="google-play-btn_svg__c" x1="33.696" y1="20" x2="9.598" y2="20" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FFE000" />
                      <stop offset="0.409" stopColor="#FFBD00" />
                      <stop offset="0.775" stopColor="orange" />
                      <stop offset="1" stopColor="#FF9C00" />
                    </linearGradient>
                    <linearGradient id="google-play-btn_svg__d" x1="24.724" y1="22.297" x2="8.761" y2="49.054" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF3A44" />
                      <stop offset="1" stopColor="#C31162" />
                    </linearGradient>
                    <linearGradient id="google-play-btn_svg__e" x1="7.264" y1="0.179" x2="14.386" y2="12.129" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#32A071" />
                      <stop offset="0.069" stopColor="#2DA771" />
                      <stop offset="0.476" stopColor="#15CF74" />
                      <stop offset="0.801" stopColor="#06E775" />
                      <stop offset="1" stopColor="#00F076" />
                    </linearGradient>
                    <clipPath id="google-play-btn_svg__a">
                      <path fill="#fff" d="M0 0h135v40H0z" />
                    </clipPath>
                  </defs>
                </svg>
              </a>
              <a className="StoreButtons_link__Om7fI" href="https://apps.apple.com/us/app/ice-fishing-game-catching-carp/id861941885" rel="noopener noreferrer" target="_blank">
                <svg width="120" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M110.135 0H9.535c-.367 0-.73 0-1.095.002-.306.002-.61.008-.919.013C6.85.022 6.18.082 5.517.19a6.665 6.665 0 0 0-1.9.627A6.438 6.438 0 0 0 .193 5.521a12.993 12.993 0 0 0-.179 2.002c-.01.307-.01.615-.015.921v23.114c.005.311.006.612.015.922.008.671.068 1.34.18 2.002.11.663.32 1.305.624 1.905.303.598.701 1.143 1.179 1.614.473.477 1.019.875 1.618 1.179.599.304 1.24.517 1.901.63a13.47 13.47 0 0 0 2.004.177c.31.007.613.01.919.01.366.003.728.003 1.095.003h100.6c.359 0 .724 0 1.084-.002.304 0 .617-.004.922-.01.67-.01 1.338-.068 2-.178a6.811 6.811 0 0 0 1.908-.63 6.296 6.296 0 0 0 1.617-1.18 6.407 6.407 0 0 0 1.182-1.613c.302-.6.51-1.242.619-1.905.111-.661.173-1.33.185-2.002.004-.31.004-.611.004-.921.008-.364.008-.725.008-1.094V9.536c0-.366 0-.73-.008-1.092 0-.306 0-.614-.004-.92a13.57 13.57 0 0 0-.185-2.003 6.648 6.648 0 0 0-.619-1.903 6.469 6.469 0 0 0-2.799-2.8 6.77 6.77 0 0 0-1.908-.627c-.661-.11-1.33-.17-2-.177-.305-.004-.618-.01-.922-.012-.36-.002-.725-.002-1.084-.002Z" fill="#A6A6A6" />
                  <path d="M8.445 39.125c-.305 0-.602-.004-.904-.01a12.696 12.696 0 0 1-1.87-.164 5.884 5.884 0 0 1-1.656-.548 5.406 5.406 0 0 1-1.397-1.016 5.321 5.321 0 0 1-1.02-1.397 5.722 5.722 0 0 1-.544-1.657 12.413 12.413 0 0 1-.166-1.875c-.007-.21-.015-.913-.015-.913v-23.1s.009-.692.015-.895a12.37 12.37 0 0 1 .165-1.872 5.755 5.755 0 0 1 .544-1.662c.26-.518.603-.99 1.015-1.398A5.565 5.565 0 0 1 5.668 1.05C6.288.95 6.915.895 7.543.887l.902-.012h102.769l.913.013a12.37 12.37 0 0 1 1.858.162 5.933 5.933 0 0 1 1.671.548 5.589 5.589 0 0 1 2.415 2.42c.261.52.441 1.076.536 1.649.103.624.161 1.255.173 1.887.003.283.003.588.003.89.008.375.008.732.008 1.092v20.929c0 .363 0 .718-.008 1.075 0 .325 0 .623-.004.93-.011.62-.068 1.24-.171 1.853a5.716 5.716 0 0 1-.54 1.67 5.47 5.47 0 0 1-1.015 1.386 5.414 5.414 0 0 1-1.4 1.022 5.855 5.855 0 0 1-1.668.55c-.618.101-1.243.156-1.869.163-.293.007-.599.011-.897.011l-1.084.002-101.69-.002Z" fill="#000" />
                  <path d="M24.768 20.3a4.95 4.95 0 0 1 2.357-4.152 5.066 5.066 0 0 0-3.992-2.157c-1.679-.176-3.307 1.005-4.162 1.005-.873 0-2.19-.988-3.609-.959a5.315 5.315 0 0 0-4.473 2.728c-1.934 3.349-.491 8.27 1.361 10.976.927 1.326 2.01 2.806 3.428 2.754 1.387-.058 1.905-.885 3.58-.885 1.658 0 2.144.885 3.59.851 1.489-.024 2.427-1.33 3.32-2.669a10.962 10.962 0 0 0 1.52-3.092 4.781 4.781 0 0 1-2.92-4.4ZM22.036 12.21a4.872 4.872 0 0 0 1.114-3.49 4.957 4.957 0 0 0-3.207 1.66 4.635 4.635 0 0 0-1.144 3.361 4.099 4.099 0 0 0 3.237-1.53ZM42.3 27.14h-4.733l-1.136 3.356h-2.005l4.483-12.418h2.083l4.484 12.418h-2.04l-1.135-3.356Zm-4.242-1.55h3.752l-1.85-5.446h-.052l-1.85 5.447ZM55.157 25.97c0 2.813-1.506 4.62-3.778 4.62a3.07 3.07 0 0 1-2.849-1.583h-.043v4.484H46.63V21.442h1.799v1.506h.034a3.212 3.212 0 0 1 2.883-1.6c2.298 0 3.812 1.816 3.812 4.622Zm-1.91 0c0-1.833-.947-3.038-2.392-3.038-1.42 0-2.375 1.23-2.375 3.038 0 1.824.955 3.046 2.375 3.046 1.445 0 2.392-1.197 2.392-3.046ZM65.122 25.97c0 2.813-1.506 4.62-3.778 4.62a3.069 3.069 0 0 1-2.849-1.583h-.043v4.484h-1.858V21.442h1.799v1.506h.034a3.21 3.21 0 0 1 2.883-1.6c2.297 0 3.812 1.816 3.812 4.622Zm-1.91 0c0-1.833-.947-3.038-2.393-3.038-1.42 0-2.375 1.23-2.375 3.038 0 1.824.955 3.046 2.375 3.046 1.446 0 2.393-1.197 2.393-3.046ZM71.709 27.036c.138 1.232 1.334 2.04 2.969 2.04 1.566 0 2.693-.808 2.693-1.919 0-.964-.68-1.54-2.289-1.936l-1.61-.388c-2.28-.55-3.338-1.617-3.338-3.348 0-2.142 1.867-3.614 4.518-3.614 2.624 0 4.423 1.472 4.484 3.614H77.26c-.113-1.239-1.137-1.987-2.634-1.987-1.497 0-2.522.757-2.522 1.858 0 .878.655 1.395 2.255 1.79l1.369.336c2.547.603 3.606 1.626 3.606 3.443 0 2.323-1.85 3.778-4.794 3.778-2.754 0-4.613-1.42-4.733-3.667h1.902ZM83.344 19.3v2.142h1.721v1.472h-1.721v4.991c0 .776.345 1.137 1.101 1.137a5.81 5.81 0 0 0 .612-.043v1.463c-.34.064-.686.092-1.033.086-1.833 0-2.547-.689-2.547-2.444v-5.19H80.16v-1.472h1.317V19.3h1.867ZM86.064 25.97c0-2.849 1.678-4.639 4.294-4.639 2.625 0 4.295 1.79 4.295 4.639 0 2.856-1.66 4.638-4.295 4.638-2.633 0-4.294-1.782-4.294-4.638Zm6.696 0c0-1.954-.896-3.108-2.402-3.108-1.505 0-2.4 1.162-2.4 3.108 0 1.962.895 3.106 2.4 3.106 1.506 0 2.402-1.144 2.402-3.106ZM96.184 21.442h1.772v1.541H98a2.16 2.16 0 0 1 2.178-1.635c.214-.001.428.022.637.07v1.737a2.603 2.603 0 0 0-.835-.112 1.872 1.872 0 0 0-1.937 2.083v5.37h-1.858v-9.053ZM109.382 27.837c-.25 1.643-1.851 2.771-3.899 2.771-2.633 0-4.268-1.764-4.268-4.595 0-2.84 1.643-4.682 4.19-4.682 2.505 0 4.08 1.72 4.08 4.466v.637h-6.394v.112a2.353 2.353 0 0 0 1.458 2.391c.31.127.643.186.977.173a2.048 2.048 0 0 0 2.091-1.273h1.765Zm-6.282-2.702h4.526a2.184 2.184 0 0 0-.608-1.634 2.188 2.188 0 0 0-1.613-.664 2.292 2.292 0 0 0-2.305 2.298ZM37.827 8.73a2.64 2.64 0 0 1 2.808 2.965c0 1.907-1.03 3.002-2.808 3.002h-2.155V8.732h2.155ZM36.6 13.855h1.125a1.876 1.876 0 0 0 1.967-2.146 1.88 1.88 0 0 0-1.967-2.134h-1.125v4.28ZM41.682 12.444a2.134 2.134 0 1 1 4.247 0 2.135 2.135 0 1 1-4.247 0Zm3.333 0c0-.976-.439-1.547-1.208-1.547-.773 0-1.207.571-1.207 1.547 0 .984.434 1.55 1.207 1.55.77 0 1.208-.57 1.208-1.55ZM51.574 14.697h-.922l-.93-3.316h-.07l-.927 3.316h-.913l-1.242-4.502h.902l.806 3.436h.067l.925-3.436h.853l.926 3.436h.07l.803-3.436h.889l-1.237 4.502ZM53.853 10.195h.856v.715h.066a1.348 1.348 0 0 1 1.344-.802 1.464 1.464 0 0 1 1.559 1.675v2.915h-.889v-2.692c0-.724-.314-1.084-.972-1.084a1.032 1.032 0 0 0-1.075 1.141v2.635h-.889v-4.503ZM59.094 8.437h.888v6.26h-.888v-6.26ZM61.219 12.444a2.133 2.133 0 1 1 4.248 0 2.135 2.135 0 1 1-4.248 0Zm3.333 0c0-.976-.439-1.547-1.208-1.547-.773 0-1.207.571-1.207 1.547 0 .984.435 1.55 1.207 1.55.77 0 1.208-.57 1.208-1.55ZM66.402 13.424c0-.81.604-1.278 1.675-1.344l1.22-.07v-.39c0-.475-.315-.743-.922-.743-.496 0-.84.182-.939.5h-.86c.091-.773.819-1.27 1.84-1.27 1.129 0 1.766.563 1.766 1.514v3.076h-.856v-.632h-.07a1.516 1.516 0 0 1-1.353.707 1.36 1.36 0 0 1-1.5-1.348Zm2.895-.385v-.376l-1.1.07c-.62.042-.901.253-.901.65 0 .405.351.64.835.64a1.062 1.062 0 0 0 1.166-.984ZM71.35 12.444c0-1.423.731-2.324 1.869-2.324a1.483 1.483 0 0 1 1.38.79h.067V8.437h.889v6.26h-.852v-.71h-.07a1.563 1.563 0 0 1-1.414.785c-1.146 0-1.87-.902-1.87-2.328Zm.918 0c0 .955.45 1.53 1.203 1.53.749 0 1.212-.583 1.212-1.526 0-.939-.468-1.53-1.212-1.53-.748 0-1.203.579-1.203 1.526ZM79.23 12.444a2.134 2.134 0 1 1 4.248 0 2.133 2.133 0 1 1-4.247 0Zm3.334 0c0-.976-.439-1.547-1.208-1.547-.773 0-1.207.571-1.207 1.547 0 .984.434 1.55 1.207 1.55.77 0 1.208-.57 1.208-1.55ZM84.67 10.195h.855v.715h.067a1.348 1.348 0 0 1 1.344-.802 1.464 1.464 0 0 1 1.558 1.675v2.915h-.888v-2.692c0-.724-.315-1.084-.972-1.084a1.032 1.032 0 0 0-1.075 1.141v2.635h-.89v-4.503ZM93.517 9.073v1.142h.975v.749h-.975v2.315c0 .472.194.678.636.678.114 0 .227-.007.34-.02v.74c-.16.029-.322.044-.484.045-.989 0-1.382-.347-1.382-1.215v-2.543h-.715v-.749h.715V9.073h.89ZM95.705 8.437h.88v2.481h.071a1.386 1.386 0 0 1 1.373-.806 1.484 1.484 0 0 1 1.551 1.678v2.908h-.89v-2.689c0-.719-.334-1.083-.962-1.083a1.053 1.053 0 0 0-1.134 1.142v2.63h-.889V8.436ZM104.761 13.482a1.823 1.823 0 0 1-1.951 1.303 2.05 2.05 0 0 1-2.01-1.448 2.05 2.05 0 0 1-.07-.877 2.093 2.093 0 0 1 .071-.88 2.079 2.079 0 0 1 2.005-1.473c1.253 0 2.009.857 2.009 2.27v.31h-3.18v.05a1.191 1.191 0 0 0 1.2 1.29 1.076 1.076 0 0 0 1.071-.545h.855Zm-3.126-1.451h2.275a1.093 1.093 0 0 0-1.109-1.166 1.15 1.15 0 0 0-1.166 1.166Z" fill="#fff" />
                </svg>
              </a>
            </div>
          </div>
          <div className="AboutGame_container__qsWTk">
            <div className="AboutGame_rightSidebarSmallBanner__TmMoZ">
              <div style={{ margin: "0px auto", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ margin: "0px auto", display: "flex", flexDirection: "column", justifyContent: "center", width: "100%" }} id="wgAdPlacement_2" />
              </div>
            </div>
            <div className="AboutGame_infoContainer__aGl2T">
              <div className="AboutGame_infoItems___XtPG">
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Release date</p>
                  <p className="AboutGame_value__PMQmF">February 2024</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Developer</p>
                  <p className="AboutGame_value__PMQmF">dreamgames</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Platform</p>
                  <p className="AboutGame_value__PMQmF">All devices</p>
                </div>
              </div>
              <div className="AboutGame_tags__eiMS_">
                <p className="AboutGame_title__aexEa">Tags</p>
                <div className="AboutGame_tagsWrapper__Fx3Ce">
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/fishing">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Fishing" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/4c3baabb9891d1a6-958e7b0484be25cbb35182aff5810834.png 1x" src="/site-assets/4c3baabb9891d1a6-958e7b0484be25cbb35182aff5810834.png" />
                    <p className="TagCard_name__rklaa">Fishing</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/simulation">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Simulation" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/53cf3b76d75f47b0-a792d07444678a8c4586c632c0b15cfb.png 1x" src="/site-assets/53cf3b76d75f47b0-a792d07444678a8c4586c632c0b15cfb.png" />
                    <p className="TagCard_name__rklaa">Simulation</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/3d">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for 3D" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/5db565ec31d6d4a7.webp 1x" src="/site-assets/5db565ec31d6d4a7.webp" />
                    <p className="TagCard_name__rklaa">3D</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/relaxing">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Relaxing" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/7434c1e71576c86e.jpg 1x" src="/site-assets/7434c1e71576c86e.jpg" />
                    <p className="TagCard_name__rklaa">Relaxing</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/snow">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Snow" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/6d2bb1e206de6180-b69237d9f987ea58357845d0257b56ce.png 1x" src="/site-assets/6d2bb1e206de6180-b69237d9f987ea58357845d0257b56ce.png" />
                    <p className="TagCard_name__rklaa">Snow</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <section className="RelatedGames_container__Aijbd" aria-labelledby="related-games-heading">
            <h2 className="RelatedGames_title__qxhj_" id="related-games-heading">Games like Ice fishing 3D</h2>
            <p className="RelatedGames_intro__TTST3">More Fishing and Casual games to play next, straight in the browser.</p>
            <ul className="RelatedGames_list__fAhHK">
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/traffic-jam-3d">Traffic Jam 3D</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/granny">Granny</a>
                <span className="RelatedGames_meta__f5r2S">Adventure · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/slope">Slope</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/2v2-io">2v2.io</a>
                <span className="RelatedGames_meta__f5r2S">.IO · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/stunt-multiplayer-arena">Stunt Multiplayer Arena</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/dig-out-of-prison">Dig Out of Prison</a>
                <span className="RelatedGames_meta__f5r2S">Adventure · 8.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/raft-life">Raft Life</a>
                <span className="RelatedGames_meta__f5r2S">Adventure · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/terraria-online">Terraria Online</a>
                <span className="RelatedGames_meta__f5r2S">Adventure · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/falling-ballz">Falling Ballz</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 8.8/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/cool-kingdom">Cool Kingdom</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 7.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/a-shedletsky-pov">A Shedletsky POV</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/friday-night-funkin">Friday Night Funkin'</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/melon-playground">Melon Playground</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/tb-world">TB World</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.8/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/gold-digger-frvr">Gold Digger FRVR</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/pixel-speedrun">Pixel Speedrun</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/create-a-ride">Create-A-Ride</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/papas-taco-mia">Papa's Taco Mia!</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/cargo-skates">Cargo Skates</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.8/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/little-alchemy-2">Little Alchemy 2</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/secret-office-kissing">Secret Office Kissing</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/fnf-vs-sunday">FNF: VS Sunday</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/cooking-festival">Cooking Festival</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/bubble-shooter-free-2">Bubble Shooter Free 2</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 10.0/10</span>
              </li>
            </ul>
          </section>
        </div>
        <div className="SingleGame_rightFromDescriptionGames__3zlB2">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/diner-dash">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/33b35098213ec5db.webp" srcSet="/site-assets/33b35098213ec5db.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Diner Dash" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Diner Dash</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/hello-kitty-matching-pairs">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/f515b36a79d18b5c.webp" srcSet="/site-assets/f515b36a79d18b5c.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hello Kitty: Matching Pairs" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hello Kitty: Matching Pairs</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/ocean-kids-back-to-school">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/ed3158211d587f3a.webp" srcSet="/site-assets/ed3158211d587f3a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Ocean Kids Back To School" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Ocean Kids Back To School</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-vs-tord">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/09ab06a0ca3a70bd.webp" srcSet="/site-assets/09ab06a0ca3a70bd.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF vs Tord" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF vs Tord</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/ludo-hero">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/a24f19fa6e9c4fd1.webp" srcSet="/site-assets/a24f19fa6e9c4fd1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Ludo Hero" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Ludo Hero</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-vs-steve">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0012337aec79e1c8.webp" srcSet="/site-assets/0012337aec79e1c8.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF vs Steve" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF vs Steve</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-sonic-jam">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/c3da6508163d8d20.webp" srcSet="/site-assets/c3da6508163d8d20.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Sonic Jam" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: Sonic Jam</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/endless-siege">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/c6d55149f924aa68.webp" srcSet="/site-assets/c6d55149f924aa68.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Endless Siege" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Endless Siege</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/bricks-breaker">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/a6c828e09fd7e0d6.webp" srcSet="/site-assets/a6c828e09fd7e0d6.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Bricks Breaker" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Bricks Breaker</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-friday-night-fever-frenzy">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/4edd870ea34ff49c.webp" srcSet="/site-assets/4edd870ea34ff49c.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Friday Night Fever: Frenzy" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: Friday Night Fever: Frenzy</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/roblox-blade-ball-scratch">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/b5ef1471bcf9c47b.webp" srcSet="/site-assets/b5ef1471bcf9c47b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Roblox Blade Ball (Scratch)" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Roblox Blade Ball (Scratch)</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/carrom-online">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/57171f9901596096.webp" srcSet="/site-assets/57171f9901596096.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Carrom Online" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Carrom Online</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-vs-nonsense">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/525efc70e0cb6c62.webp" srcSet="/site-assets/525efc70e0cb6c62.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF vs Nonsense" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF vs Nonsense</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/disc-us">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/174f5a7d629fc5ee.webp" srcSet="/site-assets/174f5a7d629fc5ee.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Disc Us" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Disc Us</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/dessert-maker">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/38d63af78aa5888a.webp" srcSet="/site-assets/38d63af78aa5888a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Dessert Maker" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Dessert Maker</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fish-eat-getting-big">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/483438839114a97f.webp" srcSet="/site-assets/483438839114a97f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fish Eat Getting Big" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Fish Eat Getting Big</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
        </div>
      </div>
      <div className="SingleGame_likedGames__AmYHF" style={{ width: "1336px" }}>
        <div className="MultiRowGameSlider_container__80OAB">
          <div className="MultiRowGameSlider_controls__zXGwV">
            <a className="NavLink_link__TbASG" aria-label="Trending now" data-text="Trending now" href="/categories/popular" target="_self">
              <h2 className="MultiRowGameSlider_multiRowSliderTitle__pgwtd">Trending now</h2>
            </a>
            <a className="NavLink_link__TbASG MultiRowGameSlider_seeAll__5db3f" data-text="See all" href="/categories/popular" target="_self">
              <p>See all</p>
            </a>
          </div>
          <div className="MultiRowGameSlider_gameCarouselWrapperNavigation__Uuk_t">
            <button className="SliderArrow_slideArrow__cXoHU MultiRowGameSlider_arrow__yiahu SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18" aria-label="Previous games">
              <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="SliderArrow_slideArrow__cXoHU MultiRowGameSlider_arrow__yiahu SliderArrow_nextBtn__nmad_" aria-label="Next games">
              <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="keen-slider MultiRowGameSlider_gameCarouselContainer__0RjmP MultiRowGameSlider_extraResolution__m88hV" style={{ paddingLeft: "0px" }}>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_firstSlide__XUa2n" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(0px, 0px, 0px)" }} id="0">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/flip-duel">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/161f8361b85cd20e.webp" srcSet="/site-assets/161f8361b85cd20e.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Flip Duel" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Flip Duel</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Sports</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/fashion-fiesta">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/6b2137a9d95697f1.webp" srcSet="/site-assets/6b2137a9d95697f1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fashion Fiesta" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Fashion Fiesta</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Beauty</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/snakearea-io">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/29730b9e9d15d04d.webp" srcSet="/site-assets/29730b9e9d15d04d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SnakeArea.io" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">SnakeArea.io</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">.IO</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/paint-or-hunt">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/84d9f891ee7b7fb9.webp" srcSet="/site-assets/84d9f891ee7b7fb9.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Paint or Hunt" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Paint or Hunt</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Casual</span>
                          <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/pizza-tower">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/34f25a363b4eea55.webp" srcSet="/site-assets/34f25a363b4eea55.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pizza Tower" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Pizza Tower</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(8px, 0px, 0px)" }} id="1">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/slope">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/a907b0ce61549e06.webp" srcSet="/site-assets/a907b0ce61549e06.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Slope" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Slope</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Arcade</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/a-shedletsky-pov">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/ea1fa5736bd44e70.webp" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">A Shedletsky POV</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Casual</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/race-survival-arena-king">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Race Survival: Arena King</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Driving</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/a73c22a4ca3d083a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Traffic Jam 3D</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Driving</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/5a2922ea540b0599.webp" srcSet="/site-assets/5a2922ea540b0599.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift Hunters" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Drift Hunters</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Driving</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(16px, 0px, 0px)" }} id="2">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/e0271dbdd1934a37.webp" srcSet="/site-assets/e0271dbdd1934a37.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Moto X3M Original" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Moto X3M Original</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u">
                    <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                      <span>Hot</span>
                      <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                    </div>
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/obby-world-squid-escape">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/733debdec1e34678.webp" srcSet="/site-assets/733debdec1e34678.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Obby World: Squid Escape" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Obby World: Squid Escape</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/granny">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/90dcd3db80695c06.webp" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/6b9b1882cd6674a2.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Granny</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Adventure</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/wacky-flip">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/c6a416654eaa0251.webp" srcSet="/site-assets/c6a416654eaa0251.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wacky Flip" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Wacky Flip</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Sports</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u">
                      <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U">
                        <span>Hot</span>
                        <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                      </div>
                    </div>
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys-2">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/323be2eb83d31573.webp" srcSet="/site-assets/323be2eb83d31573.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's 2" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Five Nights at Freddy's 2</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_lastSlide__D7s4a" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(24px, 0px, 0px)" }} id="3">
                <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu">
                  <a className="GameCard_link__t5f9a" href="/game/basket-random">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/8738ccad54ddb001.webp" srcSet="/site-assets/8738ccad54ddb001.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Basket Random" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Basket Random</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Sports</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/snow-rider-3d">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b0516137ded5bb09.webp" srcSet="/site-assets/b0516137ded5bb09.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snow Rider 3D" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Snow Rider 3D</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/run-3">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/1badeff19a0fea8e.webp" srcSet="/site-assets/1badeff19a0fea8e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Run 3" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Run 3</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Action</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/veck-io">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/0e89b0b34320dac1.webp" srcSet="/site-assets/0e89b0b34320dac1.webp 160w, /site-assets/815c4f312b88490b.webp 240w, /site-assets/6a1737c9daa39926.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Veck.io" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">Veck.io</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">.IO</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                  <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju">
                    <a className="GameCard_link__t5f9a" href="/game/get-yoked">
                      <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/080b93c470778100.webp" srcSet="/site-assets/080b93c470778100.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GET YOKED" loading="lazy" decoding="async" />
                      </div>
                      <span className="GameCard_caption__INET4" aria-hidden="true">
                        <span className="GameCard_captionTitle___nJvZ">GET YOKED</span>
                        <span className="GameCard_captionMeta__l2xyE">
                          <span className="GameCard_captionChip__ZChBh">Sports</span>
                          <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                        </span>
                      </span>
                    </a>
                    <div className="GameCard_labelWr__OUn_u" />
                  </div>
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(32px, 0px, 0px)" }} id="4">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(40px, 0px, 0px)" }} id="5">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(48px, 0px, 0px)" }} id="6">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(56px, 0px, 0px)" }} id="7">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(64px, 0px, 0px)" }} id="8">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(72px, 0px, 0px)" }} id="9">
                <div className="MultiRowSlide_emptySlide__IOHs9" />
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
                <div className="MultiRowSlide_cardsContainer__IaZxv">
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                  <div className="MultiRowSlide_emptySlide__IOHs9" />
                </div>
              </div>
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(80px, 0px, 0px)" }} id="10" />
              <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(88px, 0px, 0px)" }} id="11" />
              <div className="MultiRowGameSlider_seeAllBtn__vcNu_ keen-slider__slide" style={{ minWidth: "319.805px", maxWidth: "319.805px", transform: "translate3d(96px, 0px, 0px)" }}>
                <a className="NavLink_link__TbASG MultiRowGameSlider_link__FLlT3" aria-label="See all" data-text="See all" href="/categories/popular" target="_self">
                  <button className="Buttons_button__W2cCA Buttons_rounded__WNp8y" type="button">
                    <p className="">See all</p>
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="SingleGame_rightSidebarBigBanner__8oEEy SingleGame_smallScreensOnly__WeDm6" />
    </div>
  </main>
  <footer>
    <div className="Footer_container__1Z6fg">
      <div className="Footer_logoBlock__JIgnn">
        <a href="/">
          <div className="Logo_logo__H5Fps Footer_logo__Hb7NB">
            <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
            <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
            <span className="Logo_hats___CszJ" style={{ width: "132px", height: "64px" }} aria-hidden="true">
              <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT" data-season-only="halloween">
                <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                    <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  </g>
                  <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
                  <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N" data-season-only="christmas">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                    <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                    <circle cx="21.2" cy="8.6" r="2.3" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX" data-season-only="winter">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="Logo_hatOutline__wrw_u">
                    <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                    <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                    <circle cx="12" cy="3.6" r="2.7" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                  <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                  <path className="Logo_hatRib__1odDC" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
                </svg>
              </span>
            </span>
          </div>
        </a>
        <p className="Footer_rights__sAiDl">© 2026 HahaGames. All rights reserved.</p>
      </div>
      <div className="Footer_linksBlock__uGsO3">
        <div className="Footer_links__dHuz3">
          <p className="Footer_linksHeader__RbtL_">Information</p>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="All games" href="/games" target="_blank">
            <p>All games</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Blog" href="/blog" target="_blank">
            <p>Blog</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="About us" href="/about" target="_blank">
            <p>About us</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="How we choose games" href="/editorial-policy" target="_blank">
            <p>How we choose games</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Privacy policy" href="/privacy-policy" target="_blank">
            <p>Privacy policy</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Terms and conditions" href="/terms-and-conditions" target="_blank">
            <p>Terms and conditions</p>
          </a>
        </div>
        <div className="Footer_links__dHuz3">
          <p className="Footer_linksHeader__RbtL_">Support</p>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Contact us" href="/contacts" target="_blank">
            <p>Contact us</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="FAQ" href="/faq" target="_blank">
            <p>FAQ</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="DMCA Requests" href="/dmca" target="_blank">
            <p>DMCA Requests</p>
          </a>
          <a className="NavLink_link__TbASG Footer_navLink__s7tOq" data-text="Developers" href="/developers" target="_blank">
            <p>Developers</p>
          </a>
          <div className="RequestGame_container__STJjI">
            <p>
              <span>Request a game</span>
              <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="m6.31 6.535-.393-.043a1.458 1.458 0 0 1-1.3-1.302 83.81 83.81 0 0 1-.285-3.618c-.027-.548.557-.891 1.033-.62l2.356 1.342L9.537.74a.714.714 0 0 1 .928 0l1.816 1.553L14.637.952c.476-.271 1.06.072 1.032.62a83.682 83.682 0 0 1-.284 3.618 1.458 1.458 0 0 1-1.3 1.302l-.393.043c-1.192.13-2.426.265-3.691.265-1.265 0-2.5-.135-3.691-.265Zm-.585 1.733.394.043c1.181.129 2.514.275 3.882.275 1.368 0 2.701-.146 3.882-.275.133-.015.264-.03.394-.043a3.263 3.263 0 0 0 1.889-.872c.121-.115.304-.149.444-.058 1.007.65 1.715 1.711 1.842 2.97.188 1.86.316 3.909.309 5.778-.008 2.073-1.924 3.846-3.679 2.74-1.102-.693-1.688-1.73-1.907-2.751a.377.377 0 0 0-.364-.304H7.19a.377.377 0 0 0-.364.304c-.22 1.02-.805 2.058-1.907 2.752-1.754 1.105-3.67-.668-3.678-2.741-.008-1.87.12-3.918.308-5.778.127-1.259.835-2.32 1.843-2.97.14-.091.322-.057.444.058a3.262 3.262 0 0 0 1.89.872Zm-1.474 3.625c0-.493.4-.892.893-.892h.281v-.281a.893.893 0 0 1 1.786 0V11h.282a.893.893 0 0 1 0 1.786H7.21v.282a.893.893 0 0 1-1.786 0v-.282h-.28a.893.893 0 0 1-.894-.893Zm9.093-1.048c.494 0 .893.4.893.893v.31a.893.893 0 1 1-1.786 0v-.31c0-.493.4-.893.893-.893Z" fill="#868487" />
              </svg>
            </p>
          </div>
        </div>
      </div>
      <nav className="LocaleSwitcher_switcher__qNjSC" aria-label="Language">
        <button className="LocaleSwitcher_button___TNwD LocaleSwitcher_selector__RR3to" aria-expanded="false" aria-haspopup="true" aria-label="Select your language"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="42" height="42" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</button>
        <div className="LocaleSwitcher_popoverWrapper__qj4ht">
          <div className="LocaleSwitcher_popoverContent__7vQ_T">
            <p className="LocaleSwitcher_title__0oJ_4">Select your language</p>
            <ul className="LocaleSwitcher_localesWrapper__Y0elz">
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/game/ice-fishing-3d" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/game/ice-fishing-3d" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/game/ice-fishing-3d" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/game/ice-fishing-3d" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/game/ice-fishing-3d" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/game/ice-fishing-3d" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
              </li>
            </ul>
          </div>
          <div className="LocaleSwitcher_pointer__5qNDY" aria-hidden="true" />
        </div>
      </nav>
    </div>
  </footer>
</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="__next">
        <div id="cloudflare-captcha-common-widget" />
        <div className="LandingTemplate_container__s0m0a" data-site-import-carousel-root="0">{carouselContent0}</div>
        <div />
      </div>
      <div id="popover-root" />
      <div className="fc-ccpa-root [direction:ltr]!">
        <div className="fc-dialog-container">
          <div className="fc-dns-dialog">
            <button ref={privacyTriggerRef} className="fc-dns-link" role="button" aria-label="Do Not Sell or Share My Personal Information" aria-expanded={privacyOpen} aria-controls="privacy-dialog" onClick={() => setPrivacyOpen(true)} tabIndex={0}>
              <div className="fc-button-background" />
              <p>Do Not Sell or Share My Personal Information</p>
            </button>
          </div>
          {privacyOpen && (
            <div className="fc-confirmation-dialog">
            <div className="fc-dialog-overlay" />
            <div className="fc-confirmation-dialog-container">
              <div id="privacy-dialog" ref={privacyDialogRef} className="fc-confirmation-dialog-content" role="dialog" aria-modal="true" aria-label="Opt out of the sale or sharing of personal information" tabIndex={0}>
                <div className="fc-dialog-header">
                  <div className="fc-header-image-container">
                    <img className="fc-header-image" alt="Opt out of the sale or sharing of personal information" src="/site-assets/e52878ee6b734027.png" />
                  </div>
                  <h1>Opt out of the sale or sharing of personal information</h1>
                </div>
                <div className="fc-dialog-body">
                  <p>We won't sell or share your personal information to inform the ads you see. You may still see interest-based ads if your information is sold or shared by other companies or was sold or shared previously.</p>
                </div>
                <div className="fc-footer-buttons">
                  <button className="fc-cta-button fc-cta-close" role="button" aria-label="Dismiss" onClick={() => setPrivacyOpen(false)} tabIndex={0}>
                    <div className="fc-button-background" />
                    <p className="fc-button-label">Dismiss</p>
                  </button>
                  <button className="fc-cta-button fc-cta-opt-out" role="button" aria-label="Opt out" onClick={optOut} tabIndex={0}>
                    <div className="fc-button-background" />
                    <p className="fc-button-label">Opt out</p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="Modal_modal__Kv5pC [overflow-y:auto] [will-change:transform,opacity]">
        <div className="Modal_modal_content__aEewM LikesAndDislikes_modals__nQwtb min-w-[100px] [@media(max-width:520px)]:right-[16px]">
          <div className="Modal_close__ESLrT right-[15px]">
            <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
      <div className="Modal_modal__Kv5pC [overflow-y:auto] [will-change:transform,opacity]">
        <div className="Modal_modal_content__aEewM Description_shareModal__SmmTa min-w-[100px] [@media(max-width:520px)]:right-[16px]">
          <div className="Modal_close__ESLrT right-[15px]">
            <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
            </svg>
          </div>
          <div>
            <h2 className="ShareModal_modalTitle___ng6A">Spread the joy, share Color Bouncing Balls with your friends!</h2>
            <div className="ShareModal_linkField__KYDGC">
              <input readOnly aria-label="Share link" defaultValue="https://www.hahagames.com/game/color-bouncing-balls" />
              <button className="ShareModal_copy__RdVxA CopyField_button__H1sQX items-center justify-end min-w-[62px] select-none" type="button" aria-label="Copy link">Copy</button>
              <span className={"\x73r-only"} role="status" aria-live="polite" />
            </div>
            <div className="ShareModal_socialBlock__twIy9 gap-[15px]">
              <button aria-label="Share on Facebook">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#3b5998" />
                  <path d="M34.1 47V33.3h4.6l.7-5.3h-5.3v-3.4c0-1.5.4-2.6 2.6-2.6h2.8v-4.8c-.5-.1-2.2-.2-4.1-.2-4.1 0-6.9 2.5-6.9 7v4H24v5.3h4.6V47h5.5z" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on X">
                <svg width="40" height="40" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="56" height="56" rx="28" fill="#000" />
                  <path d="M35.172 18h3.525l-7.74 8.911L40 39h-7.097l-5.556-7.346L20.985 39H17.46l8.2-9.531L17 18h7.273l5.02 6.71L35.172 18Zm-1.234 18.908h1.954L23.246 20.015h-2.1l12.792 16.893Z" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on WhatsApp">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#25D366" />
                  <path d="M42.323 33.933c-.518-.259-3.047-1.497-3.521-1.667-.471-.174-.816-.26-1.16.258-.342.51-1.33 1.665-1.631 2.007-.3.337-.6.362-1.113.13-.518-.26-2.18-.803-4.148-2.564-1.533-1.372-2.563-3.055-2.866-3.573-.3-.517-.034-.802.225-1.061.233-.233.518-.596.777-.906.254-.31.336-.518.513-.855.17-.362.085-.647-.044-.906-.13-.259-1.16-2.796-1.59-3.806-.414-1.01-.842-.88-1.16-.88-.298-.026-.642-.026-.984-.026-.347 0-.906.13-1.377.622-.471.517-1.802 1.76-1.802 4.271 0 2.512 1.846 4.945 2.102 5.308.259.337 3.635 5.515 8.803 7.741 1.232.518 2.19.829 2.94 1.087 1.233.389 2.357.337 3.245.208.991-.156 3.05-1.243 3.48-2.46.44-1.217.44-2.227.31-2.46-.13-.233-.466-.362-.984-.595m-9.4 12.844h-.026c-3.055 0-6.084-.828-8.725-2.382l-.621-.37-6.473 1.683 1.735-6.291-.415-.648a17.021 17.021 0 0 1-2.615-9.077c0-9.398 7.69-17.061 17.16-17.061 4.583 0 8.88 1.786 12.117 5.022a16.899 16.899 0 0 1 5.023 12.065C50.09 38.99 42.4 46.653 32.95 46.653M47.54 15.064c-3.936-3.806-9.114-5.955-14.628-5.955-11.36 0-20.609 9.207-20.616 20.526 0 3.617.947 7.146 2.752 10.263l-2.926 10.636 10.933-2.854a20.756 20.756 0 0 0 9.857 2.499h.01c11.366 0 20.619-9.21 20.624-20.53 0-5.482-2.14-10.642-6.032-14.52" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on LinkedIn">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#007fb1" />
                  <path d="M20.4 44h5.4V26.6h-5.4V44zm2.7-26c-1.7 0-3.1 1.4-3.1 3.1 0 1.7 1.4 3.1 3.1 3.1 1.7 0 3.1-1.4 3.1-3.1 0-1.7-1.4-3.1-3.1-3.1zm16.4 8.2c-2.6 0-4.4 1.4-5.1 2.8h-.1v-2.4h-5.2V44h5.4v-8.6c0-2.3.4-4.5 3.2-4.5 2.8 0 2.8 2.6 2.8 4.6V44H46v-9.5c0-4.7-1-8.3-6.5-8.3z" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on Reddit">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#ff4500" />
                  <path d="M52.816 31.942c0-2.48-2.026-4.496-4.516-4.496a4.495 4.495 0 0 0-3.128 1.268c-3.077-2.025-7.24-3.313-11.851-3.478l2.521-7.937 6.827 1.6-.01.098c0 2.028 1.657 3.677 3.696 3.677a3.688 3.688 0 0 0 3.692-3.677 3.69 3.69 0 0 0-7.128-1.335l-7.36-1.725a.63.63 0 0 0-.747.423L32 25.212c-4.825.058-9.195 1.357-12.41 3.443a4.493 4.493 0 0 0-3.058-1.21c-2.49 0-4.515 2.017-4.515 4.497 0 1.65.906 3.08 2.238 3.861-.088.48-.146.964-.146 1.457 0 6.649 8.174 12.058 18.223 12.058 10.048 0 18.224-5.41 18.224-12.058 0-.466-.05-.925-.128-1.377 1.414-.76 2.389-2.23 2.389-3.94zm-29.28 3.088a2.687 2.687 0 0 1 2.69-2.678 2.686 2.686 0 0 1 2.687 2.678 2.684 2.684 0 0 1-2.688 2.675c-1.482 0-2.69-1.2-2.69-2.675zm15.403 7.937c-1.355 1.348-3.481 2.004-6.5 2.004l-.022-.005-.023.005c-3.02 0-5.147-.656-6.5-2.004a.627.627 0 0 1 0-.89.633.633 0 0 1 .894 0c1.105 1.1 2.94 1.634 5.606 1.634l.023.006.022-.006c2.667 0 4.501-.535 5.606-1.635a.635.635 0 0 1 .894 0 .629.629 0 0 1 0 .89zm-.32-5.262a2.684 2.684 0 0 1-2.689-2.675 2.686 2.686 0 0 1 2.688-2.678 2.686 2.686 0 0 1 2.688 2.678 2.684 2.684 0 0 1-2.688 2.675z" fill="#fff" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="Modal_modal__Kv5pC [overflow-y:auto] [will-change:transform,opacity]">
        <div className="Modal_modal_content__aEewM LikesAndDislikes_modals__nQwtb min-w-[100px] [@media(max-width:520px)]:right-[16px]">
          <div className="Modal_close__ESLrT right-[15px]">
            <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
      <div className="Modal_modal__Kv5pC [overflow-y:auto] [will-change:transform,opacity]">
        <div className="Modal_modal_content__aEewM Controls_modals__jQEeF min-w-[100px] [@media(max-width:520px)]:right-[16px]">
          <div className="Modal_close__ESLrT right-[15px]">
            <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
            </svg>
          </div>
          <div>
            <h2 className="ShareModal_modalTitle___ng6A">Spread the joy, share Color Bouncing Balls with your friends!</h2>
            <div className="ShareModal_linkField__KYDGC">
              <input readOnly aria-label="Share link" defaultValue="https://www.hahagames.com/game/color-bouncing-balls" />
              <button className="ShareModal_copy__RdVxA CopyField_button__H1sQX items-center justify-end min-w-[62px] select-none" type="button" aria-label="Copy link">Copy</button>
              <span className={"\x73r-only"} role="status" aria-live="polite" />
            </div>
            <div className="ShareModal_socialBlock__twIy9 gap-[15px]">
              <button aria-label="Share on Facebook">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#3b5998" />
                  <path d="M34.1 47V33.3h4.6l.7-5.3h-5.3v-3.4c0-1.5.4-2.6 2.6-2.6h2.8v-4.8c-.5-.1-2.2-.2-4.1-.2-4.1 0-6.9 2.5-6.9 7v4H24v5.3h4.6V47h5.5z" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on X">
                <svg width="40" height="40" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="56" height="56" rx="28" fill="#000" />
                  <path d="M35.172 18h3.525l-7.74 8.911L40 39h-7.097l-5.556-7.346L20.985 39H17.46l8.2-9.531L17 18h7.273l5.02 6.71L35.172 18Zm-1.234 18.908h1.954L23.246 20.015h-2.1l12.792 16.893Z" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on WhatsApp">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#25D366" />
                  <path d="M42.323 33.933c-.518-.259-3.047-1.497-3.521-1.667-.471-.174-.816-.26-1.16.258-.342.51-1.33 1.665-1.631 2.007-.3.337-.6.362-1.113.13-.518-.26-2.18-.803-4.148-2.564-1.533-1.372-2.563-3.055-2.866-3.573-.3-.517-.034-.802.225-1.061.233-.233.518-.596.777-.906.254-.31.336-.518.513-.855.17-.362.085-.647-.044-.906-.13-.259-1.16-2.796-1.59-3.806-.414-1.01-.842-.88-1.16-.88-.298-.026-.642-.026-.984-.026-.347 0-.906.13-1.377.622-.471.517-1.802 1.76-1.802 4.271 0 2.512 1.846 4.945 2.102 5.308.259.337 3.635 5.515 8.803 7.741 1.232.518 2.19.829 2.94 1.087 1.233.389 2.357.337 3.245.208.991-.156 3.05-1.243 3.48-2.46.44-1.217.44-2.227.31-2.46-.13-.233-.466-.362-.984-.595m-9.4 12.844h-.026c-3.055 0-6.084-.828-8.725-2.382l-.621-.37-6.473 1.683 1.735-6.291-.415-.648a17.021 17.021 0 0 1-2.615-9.077c0-9.398 7.69-17.061 17.16-17.061 4.583 0 8.88 1.786 12.117 5.022a16.899 16.899 0 0 1 5.023 12.065C50.09 38.99 42.4 46.653 32.95 46.653M47.54 15.064c-3.936-3.806-9.114-5.955-14.628-5.955-11.36 0-20.609 9.207-20.616 20.526 0 3.617.947 7.146 2.752 10.263l-2.926 10.636 10.933-2.854a20.756 20.756 0 0 0 9.857 2.499h.01c11.366 0 20.619-9.21 20.624-20.53 0-5.482-2.14-10.642-6.032-14.52" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on LinkedIn">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#007fb1" />
                  <path d="M20.4 44h5.4V26.6h-5.4V44zm2.7-26c-1.7 0-3.1 1.4-3.1 3.1 0 1.7 1.4 3.1 3.1 3.1 1.7 0 3.1-1.4 3.1-3.1 0-1.7-1.4-3.1-3.1-3.1zm16.4 8.2c-2.6 0-4.4 1.4-5.1 2.8h-.1v-2.4h-5.2V44h5.4v-8.6c0-2.3.4-4.5 3.2-4.5 2.8 0 2.8 2.6 2.8 4.6V44H46v-9.5c0-4.7-1-8.3-6.5-8.3z" fill="#fff" />
                </svg>
              </button>
              <button aria-label="Share on Reddit">
                <svg viewBox="0 0 64 64" width="40" height="40">
                  <circle cx="32" cy="32" r="31" fill="#ff4500" />
                  <path d="M52.816 31.942c0-2.48-2.026-4.496-4.516-4.496a4.495 4.495 0 0 0-3.128 1.268c-3.077-2.025-7.24-3.313-11.851-3.478l2.521-7.937 6.827 1.6-.01.098c0 2.028 1.657 3.677 3.696 3.677a3.688 3.688 0 0 0 3.692-3.677 3.69 3.69 0 0 0-7.128-1.335l-7.36-1.725a.63.63 0 0 0-.747.423L32 25.212c-4.825.058-9.195 1.357-12.41 3.443a4.493 4.493 0 0 0-3.058-1.21c-2.49 0-4.515 2.017-4.515 4.497 0 1.65.906 3.08 2.238 3.861-.088.48-.146.964-.146 1.457 0 6.649 8.174 12.058 18.223 12.058 10.048 0 18.224-5.41 18.224-12.058 0-.466-.05-.925-.128-1.377 1.414-.76 2.389-2.23 2.389-3.94zm-29.28 3.088a2.687 2.687 0 0 1 2.69-2.678 2.686 2.686 0 0 1 2.687 2.678 2.684 2.684 0 0 1-2.688 2.675c-1.482 0-2.69-1.2-2.69-2.675zm15.403 7.937c-1.355 1.348-3.481 2.004-6.5 2.004l-.022-.005-.023.005c-3.02 0-5.147-.656-6.5-2.004a.627.627 0 0 1 0-.89.633.633 0 0 1 .894 0c1.105 1.1 2.94 1.634 5.606 1.634l.023.006.022-.006c2.667 0 4.501-.535 5.606-1.635a.635.635 0 0 1 .894 0 .629.629 0 0 1 0 .89zm-.32-5.262a2.684 2.684 0 0 1-2.689-2.675 2.686 2.686 0 0 1 2.688-2.678 2.686 2.686 0 0 1 2.688 2.678 2.684 2.684 0 0 1-2.688 2.675z" fill="#fff" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}

function subscribeMobile(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}
