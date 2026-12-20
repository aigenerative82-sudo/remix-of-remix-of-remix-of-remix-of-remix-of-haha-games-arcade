import type { CSSProperties } from "react";
import { Fragment, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/game.algerian-solitaire.css?raw";

export const Route = createFileRoute("/tags/winter")({
  head: () => ({
    meta: [
      { title: "Free Winter Games ⛄ Play Online, No Download | HahaGames" },
      { name: "description", content: "Play 13 free winter games online: Heavy Jeep Winter Driving, Snow Rider 3D and more. No download, no sign-up, in your browser." },
      { property: "og:title", content: "Free Winter Games ⛄ Play Online, No Download | HahaGames" },
      { property: "og:description", content: "Play 13 free winter games online: Heavy Jeep Winter Driving, Snow Rider 3D and more. No download, no sign-up, in your browser." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "dir": "ltr", "lang": "en" }, body: { "className": "wgd", "data-site-import-popup-incomplete": "document-menu-ownership" } } },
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
    <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" enterKeyHint="search" />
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
      <button className="MenuItem_container__29P70" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }}>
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
          <div className="MenuItem_container__29P70 MenuItem_active__69OKb activeMenuItem">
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
        <h1>Winter games</h1>
      </div>
      <div>
        <div>
          <div className="GameCard_container__UNh_d GameCard_large__Ia2xu">
            <a className="GameCard_link__t5f9a" href="/game/heavy-jeep-winter-driving">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Heavy Jeep Winter Driving" fetchPriority="high" loading="eager" decoding="async" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" srcSet="/site-assets/d20880caf54e96fe.webp 160w, /site-assets/d20880caf54e96fe.webp 240w, /site-assets/d20880caf54e96fe.webp 320w, /site-assets/d20880caf54e96fe.webp 328w, /site-assets/e85138da2f5186a4.webp 492w, /site-assets/464b1dd6a947643b.webp 656w, /site-assets/464b1dd6a947643b.webp 1200w, /site-assets/464b1dd6a947643b.webp 1920w, /site-assets/464b1dd6a947643b.webp 2048w, /site-assets/464b1dd6a947643b.webp 3840w" src="/site-assets/464b1dd6a947643b.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/snow-rider-3d">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Snow Rider 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/b0516137ded5bb09.webp 160w, /site-assets/19750d93cb7f3544.webp 240w, /site-assets/e0f78dc65e07cf9b.webp 320w, /site-assets/e0f78dc65e07cf9b.webp 328w, /site-assets/e0f78dc65e07cf9b.webp 492w, /site-assets/e0f78dc65e07cf9b.webp 656w, /site-assets/e0f78dc65e07cf9b.webp 1200w, /site-assets/e0f78dc65e07cf9b.webp 1920w, /site-assets/e0f78dc65e07cf9b.webp 2048w, /site-assets/e0f78dc65e07cf9b.webp 3840w" src="/site-assets/e0f78dc65e07cf9b.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/getting-over-snow">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Getting Over Snow" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/25a4677dd4f74659.webp 160w, /site-assets/e77f4897aeaa8ee4.webp 240w, /site-assets/d659a43c79975a19.webp 320w, /site-assets/d659a43c79975a19.webp 328w, /site-assets/d659a43c79975a19.webp 492w, /site-assets/d659a43c79975a19.webp 656w, /site-assets/d659a43c79975a19.webp 1200w, /site-assets/d659a43c79975a19.webp 1920w, /site-assets/d659a43c79975a19.webp 2048w, /site-assets/d659a43c79975a19.webp 3840w" src="/site-assets/d659a43c79975a19.webp" />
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
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Semi Truck Snow Simulator" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5d948f1cf5227b92.webp 160w, /site-assets/ab4dada691d8049a.webp 240w, /site-assets/305a52fd707126dd.webp 320w, /site-assets/305a52fd707126dd.webp 328w, /site-assets/305a52fd707126dd.webp 492w, /site-assets/305a52fd707126dd.webp 656w, /site-assets/305a52fd707126dd.webp 1200w, /site-assets/305a52fd707126dd.webp 1920w, /site-assets/305a52fd707126dd.webp 2048w, /site-assets/305a52fd707126dd.webp 3840w" src="/site-assets/305a52fd707126dd.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/ice-skating-ballerina">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Ice Skating Ballerina" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/9ffa8b5bf048c24c.webp 160w, /site-assets/cc7cf1c8c3d0cb5c.webp 240w, /site-assets/b9c450671823216e.webp 320w, /site-assets/b9c450671823216e.webp 328w, /site-assets/b9c450671823216e.webp 492w, /site-assets/b9c450671823216e.webp 656w, /site-assets/b9c450671823216e.webp 1200w, /site-assets/b9c450671823216e.webp 1920w, /site-assets/b9c450671823216e.webp 2048w, /site-assets/b9c450671823216e.webp 3840w" src="/site-assets/b9c450671823216e.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Ice Skating Ballerina</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Beauty</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/escape-road-winter">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Escape Road Winter" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/70773967ef62731e.webp 160w, /site-assets/cb7d7d6b3b42779c.webp 240w, /site-assets/3b93b87ab5b1a9ad.webp 320w, /site-assets/3b93b87ab5b1a9ad.webp 328w, /site-assets/3b93b87ab5b1a9ad.webp 492w, /site-assets/3b93b87ab5b1a9ad.webp 656w, /site-assets/3b93b87ab5b1a9ad.webp 1200w, /site-assets/3b93b87ab5b1a9ad.webp 1920w, /site-assets/3b93b87ab5b1a9ad.webp 2048w, /site-assets/3b93b87ab5b1a9ad.webp 3840w" src="/site-assets/3b93b87ab5b1a9ad.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/snowball-io">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Snowball.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/db34ee149bae1b55.webp 160w, /site-assets/1454753278d1fba5.webp 240w, /site-assets/e4884dbb3b9952fd.webp 320w, /site-assets/e4884dbb3b9952fd.webp 328w, /site-assets/e4884dbb3b9952fd.webp 492w, /site-assets/e4884dbb3b9952fd.webp 656w, /site-assets/e4884dbb3b9952fd.webp 1200w, /site-assets/e4884dbb3b9952fd.webp 1920w, /site-assets/e4884dbb3b9952fd.webp 2048w, /site-assets/e4884dbb3b9952fd.webp 3840w" src="/site-assets/e4884dbb3b9952fd.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/truck-driver-snowy-roads">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Truck Driver: Snowy Roads" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/51a41a2af796e853.webp 160w, /site-assets/8609447820a797fe.webp 240w, /site-assets/7a59e77a817c146d.webp 320w, /site-assets/7a59e77a817c146d.webp 328w, /site-assets/7a59e77a817c146d.webp 492w, /site-assets/7a59e77a817c146d.webp 656w, /site-assets/7a59e77a817c146d.webp 1200w, /site-assets/7a59e77a817c146d.webp 1920w, /site-assets/7a59e77a817c146d.webp 2048w, /site-assets/7a59e77a817c146d.webp 3840w" src="/site-assets/7a59e77a817c146d.webp" />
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
          <div className="GameCard_container__UNh_d">
            <a className="GameCard_link__t5f9a" href="/game/suv-snow-driving-3d">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="SUV Snow Driving 3d" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c841ef31533a78aa.webp 160w, /site-assets/d6af257b24ccb68c.webp 240w, /site-assets/edea80c4d30821af.webp 320w, /site-assets/edea80c4d30821af.webp 328w, /site-assets/edea80c4d30821af.webp 492w, /site-assets/edea80c4d30821af.webp 656w, /site-assets/edea80c4d30821af.webp 1200w, /site-assets/edea80c4d30821af.webp 1920w, /site-assets/edea80c4d30821af.webp 2048w, /site-assets/edea80c4d30821af.webp 3840w" src="/site-assets/edea80c4d30821af.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/moto-x3m-4-winter">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Moto X3M 4: Winter" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/0308e7c1ccedbf0f.webp 160w, /site-assets/cec5214f6acb7d2b.webp 240w, /site-assets/31e4e37ff996d8b4.webp 320w, /site-assets/31e4e37ff996d8b4.webp 328w, /site-assets/31e4e37ff996d8b4.webp 492w, /site-assets/31e4e37ff996d8b4.webp 656w, /site-assets/31e4e37ff996d8b4.webp 1200w, /site-assets/31e4e37ff996d8b4.webp 1920w, /site-assets/31e4e37ff996d8b4.webp 2048w, /site-assets/31e4e37ff996d8b4.webp 3840w" src="/site-assets/31e4e37ff996d8b4.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/prinxy-winterella">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Prinxy Winterella" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/60d99cfe93f2dc89.webp 160w, /site-assets/f5af3a1bb49022d4.webp 240w, /site-assets/80cfda275e912f9f.webp 320w, /site-assets/80cfda275e912f9f.webp 328w, /site-assets/80cfda275e912f9f.webp 492w, /site-assets/80cfda275e912f9f.webp 656w, /site-assets/80cfda275e912f9f.webp 1200w, /site-assets/80cfda275e912f9f.webp 1920w, /site-assets/80cfda275e912f9f.webp 2048w, /site-assets/80cfda275e912f9f.webp 3840w" src="/site-assets/80cfda275e912f9f.webp" />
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
          <h2>Winter games</h2>
          <p>Winter games trade the summer track for snow: ride a snowboard-style run in Snow Rider 3D, drive a truck or jeep over snowy roads, throw snowballs online, or slide through a winter stunt course. When the holidays are over, this is where the snow carries on. All free, with no download.</p>
          <h2>Holiday games too</h2>
          <p>Looking for Santa, gifts and the festive ones? Head to our <a href="/tags/christmas" target="_self">Christmas games</a>.</p>
        </div>
      </div>
      <section aria-labelledby="hub-faq-heading">
        <h2 id="hub-faq-heading">Winter games: questions and answers</h2>
        <div>
          <div>
            <h3>What are the most played Winter games right now?</h3>
            <p>HahaGames has 13 Winter games. The most played right now are <a href="/game/heavy-jeep-winter-driving">Heavy Jeep Winter Driving</a>, <a href="/game/snow-rider-3d">Snow Rider 3D</a>, <a href="/game/getting-over-snow">Getting Over Snow</a>, <a href="/game/semi-truck-snow-simulator">Semi Truck Snow Simulator</a>, and <a href="/game/snowcross-stunts-x3m">Snowcross Stunts X3M</a>.</p>
          </div>
          <div>
            <h3>What are some underrated Winter games?</h3>
            <p>Highly rated by players, but played less than the hits: <a href="/game/winter-clash-3d">Winter Clash 3D</a>, <a href="/game/moto-x3m-4-winter">Moto X3M 4: Winter</a>, <a href="/game/ice-skating-ballerina">Ice Skating Ballerina</a>, <a href="/game/escape-road-winter">Escape Road Winter</a>, and <a href="/game/truck-driver-snowy-roads">Truck Driver: Snowy Roads</a>.</p>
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
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/tags/winter" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/tags/winter" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/tags/winter" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/tags/winter" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/tags/winter" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/tags/winter" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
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
    <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" enterKeyHint="search" />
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
      <button className="MenuItem_container__29P70" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }}>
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
  <main className="LandingTemplate_main__vPBHt LandingTemplate_fullHeight__SqU5o" id="main-content" tabIndex={-1} />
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
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/game/leap-and-avoid-2" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/game/leap-and-avoid-2" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/game/leap-and-avoid-2" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/game/leap-and-avoid-2" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/game/leap-and-avoid-2" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/game/leap-and-avoid-2" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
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
    <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" enterKeyHint="search" />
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
      <button className="MenuItem_container__29P70" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }}>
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
            <a className="GameCard_link__t5f9a" href="/game/minecraft-tower-defense">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Minecraft Tower Defense" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/b1173fde93189b3b.webp 160w, /site-assets/18d1dee533f9ef7f.webp 240w, /site-assets/1b1d59ec405fff18.webp 320w, /site-assets/1b1d59ec405fff18.webp 328w, /site-assets/1b1d59ec405fff18.webp 492w, /site-assets/1b1d59ec405fff18.webp 656w, /site-assets/1b1d59ec405fff18.webp 1200w, /site-assets/1b1d59ec405fff18.webp 1920w, /site-assets/1b1d59ec405fff18.webp 2048w, /site-assets/1b1d59ec405fff18.webp 3840w" src="/site-assets/1b1d59ec405fff18.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Minecraft Tower Defense</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/poker-with-friends">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Poker with Friends" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/e9ffbcd7b0551504.webp 160w, /site-assets/9864c45fb9f5cb25.webp 240w, /site-assets/b855361d882aca7e.webp 320w, /site-assets/b855361d882aca7e.webp 328w, /site-assets/b855361d882aca7e.webp 492w, /site-assets/b855361d882aca7e.webp 656w, /site-assets/b855361d882aca7e.webp 1200w, /site-assets/b855361d882aca7e.webp 1920w, /site-assets/b855361d882aca7e.webp 2048w, /site-assets/b855361d882aca7e.webp 3840w" src="/site-assets/b855361d882aca7e.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Poker with Friends</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/happy-room">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Happy Room" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ccd6ba72faef0c0e.webp 160w, /site-assets/0e718275542c938c.webp 240w, /site-assets/7e413bcac202ed63.webp 320w, /site-assets/7e413bcac202ed63.webp 328w, /site-assets/7e413bcac202ed63.webp 492w, /site-assets/7e413bcac202ed63.webp 656w, /site-assets/7e413bcac202ed63.webp 1200w, /site-assets/7e413bcac202ed63.webp 1920w, /site-assets/7e413bcac202ed63.webp 2048w, /site-assets/7e413bcac202ed63.webp 3840w" src="/site-assets/7e413bcac202ed63.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Happy Room</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/sprunki-phase-4">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Sprunki Phase 4" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/0d03486055dc58d4.webp 160w, /site-assets/dafcd5f10d7f26a2.webp 240w, /site-assets/f779966bff7a7fde.webp 320w, /site-assets/f779966bff7a7fde.webp 328w, /site-assets/f779966bff7a7fde.webp 492w, /site-assets/f779966bff7a7fde.webp 656w, /site-assets/f779966bff7a7fde.webp 1200w, /site-assets/f779966bff7a7fde.webp 1920w, /site-assets/f779966bff7a7fde.webp 2048w, /site-assets/f779966bff7a7fde.webp 3840w" src="/site-assets/f779966bff7a7fde.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Sprunki Phase 4</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.9</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-funkadelix">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="FNF: FUNKADELIX" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/b0e8a9d0660745b4.webp 160w, /site-assets/b7088a2cfed1440e.webp 240w, /site-assets/0c903c5d70fd824b.webp 320w, /site-assets/0c903c5d70fd824b.webp 328w, /site-assets/0c903c5d70fd824b.webp 492w, /site-assets/0c903c5d70fd824b.webp 656w, /site-assets/0c903c5d70fd824b.webp 1200w, /site-assets/0c903c5d70fd824b.webp 1920w, /site-assets/0c903c5d70fd824b.webp 2048w, /site-assets/0c903c5d70fd824b.webp 3840w" src="/site-assets/0c903c5d70fd824b.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: FUNKADELIX</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/monster-girls-back-to-school">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Monster Girls Back to School" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6e80f004bfd4b84b.webp 160w, /site-assets/6d258d48d96de535.webp 240w, /site-assets/00b89abd55972643.webp 320w, /site-assets/00b89abd55972643.webp 328w, /site-assets/00b89abd55972643.webp 492w, /site-assets/00b89abd55972643.webp 656w, /site-assets/00b89abd55972643.webp 1200w, /site-assets/00b89abd55972643.webp 1920w, /site-assets/00b89abd55972643.webp 2048w, /site-assets/00b89abd55972643.webp 3840w" src="/site-assets/00b89abd55972643.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Monster Girls Back to School</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/struckd-3d-game-creator">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Struckd: 3D Game Creator" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/d6ac96d4fca363fc.webp 160w, /site-assets/cb81b2215182473b.webp 240w, /site-assets/37706d9902c204d7.webp 320w, /site-assets/37706d9902c204d7.webp 328w, /site-assets/37706d9902c204d7.webp 492w, /site-assets/37706d9902c204d7.webp 656w, /site-assets/37706d9902c204d7.webp 1200w, /site-assets/37706d9902c204d7.webp 1920w, /site-assets/37706d9902c204d7.webp 2048w, /site-assets/37706d9902c204d7.webp 3840w" src="/site-assets/37706d9902c204d7.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Struckd: 3D Game Creator</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/kogama-cubecraft">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Kogama Cubecraft" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/325c1c40ba4eb450.webp 160w, /site-assets/f60cf62797cd17f1.webp 240w, /site-assets/94dea4d891e514fb.webp 320w, /site-assets/94dea4d891e514fb.webp 328w, /site-assets/94dea4d891e514fb.webp 492w, /site-assets/94dea4d891e514fb.webp 656w, /site-assets/94dea4d891e514fb.webp 1200w, /site-assets/94dea4d891e514fb.webp 1920w, /site-assets/94dea4d891e514fb.webp 2048w, /site-assets/94dea4d891e514fb.webp 3840w" src="/site-assets/94dea4d891e514fb.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Kogama Cubecraft</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.1</span>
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
              <p className="Controls_titleBlock__d_IAj">South Park Avatar Creator</p>
              <div className="Controls_controls__P2fsw">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>18</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>4</span>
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
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/ea1fa5736bd44e70.webp" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w, /site-assets/c7f000862bc141d1.webp 240w, /site-assets/5de54ba0ab266e90.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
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
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/2209fbd7bd305132.webp" srcSet="/site-assets/2209fbd7bd305132.webp 160w, /site-assets/856fce399a311a8f.webp 240w, /site-assets/e3fb8439939a7f2a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Friday Night Funkin'" loading="lazy" decoding="async" />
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
                  <a className="GameCard_link__t5f9a" href="/game/geometry-dash-wave-spam">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Geometry Dash Wave Spam" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/2f43793b537164ab.webp 160w, /site-assets/3112ba4bdc9fbab7.webp 240w, /site-assets/c0c1f8455ba75b68.webp 320w, /site-assets/c0c1f8455ba75b68.webp 328w, /site-assets/c0c1f8455ba75b68.webp 492w, /site-assets/c0c1f8455ba75b68.webp 656w, /site-assets/c0c1f8455ba75b68.webp 1200w, /site-assets/c0c1f8455ba75b68.webp 1920w, /site-assets/c0c1f8455ba75b68.webp 2048w, /site-assets/c0c1f8455ba75b68.webp 3840w" src="/site-assets/c0c1f8455ba75b68.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Geometry Dash Wave Spam</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Arcade</span>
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
                  <a className="GameCard_link__t5f9a" href="/game/get-yoked">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="GET YOKED" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/080b93c470778100.webp 160w, /site-assets/bac4b36591dbcbec.webp 240w, /site-assets/90b0b52840ff61dc.webp 320w, /site-assets/90b0b52840ff61dc.webp 328w, /site-assets/90b0b52840ff61dc.webp 492w, /site-assets/90b0b52840ff61dc.webp 656w, /site-assets/90b0b52840ff61dc.webp 1200w, /site-assets/90b0b52840ff61dc.webp 1920w, /site-assets/90b0b52840ff61dc.webp 2048w, /site-assets/90b0b52840ff61dc.webp 3840w" src="/site-assets/90b0b52840ff61dc.webp" />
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
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/wacky-flip">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Wacky Flip" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c6a416654eaa0251.webp 160w, /site-assets/2ee8e80908329346.webp 240w, /site-assets/8e8d9a5c4f060644.webp 320w, /site-assets/8e8d9a5c4f060644.webp 328w, /site-assets/8e8d9a5c4f060644.webp 492w, /site-assets/8e8d9a5c4f060644.webp 656w, /site-assets/8e8d9a5c4f060644.webp 1200w, /site-assets/8e8d9a5c4f060644.webp 1920w, /site-assets/8e8d9a5c4f060644.webp 2048w, /site-assets/8e8d9a5c4f060644.webp 3840w" src="/site-assets/8e8d9a5c4f060644.webp" />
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
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/president-simulator">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="President Simulator" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c9f329f75d85bfd6.webp 160w, /site-assets/2ecfce0d190b80ec.webp 240w, /site-assets/933d24e2cc875163.webp 320w, /site-assets/933d24e2cc875163.webp 328w, /site-assets/933d24e2cc875163.webp 492w, /site-assets/933d24e2cc875163.webp 656w, /site-assets/933d24e2cc875163.webp 1200w, /site-assets/933d24e2cc875163.webp 1920w, /site-assets/933d24e2cc875163.webp 2048w, /site-assets/933d24e2cc875163.webp 3840w" src="/site-assets/933d24e2cc875163.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">President Simulator</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Clicker</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.2</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/watermelon-suika-game">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Watermelon Suika Game" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/11c1150436b11bc3.webp 160w, /site-assets/d0a3a56ef4a1be84.webp 240w, /site-assets/56fce2585b324232.webp 320w, /site-assets/56fce2585b324232.webp 328w, /site-assets/56fce2585b324232.webp 492w, /site-assets/56fce2585b324232.webp 656w, /site-assets/56fce2585b324232.webp 1200w, /site-assets/56fce2585b324232.webp 1920w, /site-assets/56fce2585b324232.webp 2048w, /site-assets/56fce2585b324232.webp 3840w" src="/site-assets/56fce2585b324232.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Watermelon Suika Game</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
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
                  <a className="GameCard_link__t5f9a" href="/game/i-want-watermelon">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/c63b3bcfdfeb2592.webp" srcSet="/site-assets/c63b3bcfdfeb2592.webp 160w, /site-assets/af7c3945d31c3ec2.webp 240w, /site-assets/1dac1e2ec49ca260.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="I Want Watermelon" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">I Want Watermelon</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                        <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/hello-kitty-fan-room">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/c2e85f4fcd2ce244.webp" srcSet="/site-assets/c2e85f4fcd2ce244.webp 160w, /site-assets/ac1f3ff8aac7626f.webp 240w, /site-assets/880fa25f45587a82.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hello Kitty Fan Room" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Hello Kitty Fan Room</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Casual</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.1</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/battalion-commander-1917">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/d6ca0ae0cc26112a.webp" srcSet="/site-assets/d6ca0ae0cc26112a.webp 160w, /site-assets/42f4ecfefa457815.webp 240w, /site-assets/07411965eaf8dcd1.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Battalion Commander 1917" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Battalion Commander 1917</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Shooting</span>
                        <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/icy-purple-head-3">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/bce5a2b8f62a324c.webp" srcSet="/site-assets/bce5a2b8f62a324c.webp 160w, /site-assets/db0a68041eaa18bf.webp 240w, /site-assets/8b797b35504900f4.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Icy Purple Head 3" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Icy Purple Head 3</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                        <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/god-of-light">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/b8f70b9aa98cf64c.webp" srcSet="/site-assets/b8f70b9aa98cf64c.webp 160w, /site-assets/415853243da35715.webp 240w, /site-assets/7b40c7643f05179f.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="God of Light" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">God of Light</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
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
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Melon Playground" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/64583bf26b6f3abb.webp 160w, /site-assets/adc008a1aabcfad3.webp 240w, /site-assets/778f530158a6fd6f.webp 320w, /site-assets/778f530158a6fd6f.webp 328w, /site-assets/778f530158a6fd6f.webp 492w, /site-assets/778f530158a6fd6f.webp 656w, /site-assets/778f530158a6fd6f.webp 1200w, /site-assets/778f530158a6fd6f.webp 1920w, /site-assets/778f530158a6fd6f.webp 2048w, /site-assets/778f530158a6fd6f.webp 3840w" src="/site-assets/778f530158a6fd6f.webp" />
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
                <a className="GameCard_link__t5f9a" href="/game/fnf-starlight-mayhem">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="FNF: Starlight Mayhem (Vs. CJ)" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/093a6fbe81df887e.webp 160w, /site-assets/dd296fd96f7805ed.webp 240w, /site-assets/f03484663c831b37.webp 320w, /site-assets/f03484663c831b37.webp 328w, /site-assets/f03484663c831b37.webp 492w, /site-assets/f03484663c831b37.webp 656w, /site-assets/f03484663c831b37.webp 1200w, /site-assets/f03484663c831b37.webp 1920w, /site-assets/f03484663c831b37.webp 2048w, /site-assets/f03484663c831b37.webp 3840w" src="/site-assets/f03484663c831b37.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">FNF: Starlight Mayhem (Vs. CJ)</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/sprunki-sandbox-ragdoll-playground-mode">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Sprunki Sandbox: Ragdoll Playground Mode" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/765132f25050b932.webp 160w, /site-assets/c9d55bbf0c1d1ac3.webp 240w, /site-assets/eb8615f5b566f7db.webp 320w, /site-assets/eb8615f5b566f7db.webp 328w, /site-assets/eb8615f5b566f7db.webp 492w, /site-assets/eb8615f5b566f7db.webp 656w, /site-assets/eb8615f5b566f7db.webp 1200w, /site-assets/eb8615f5b566f7db.webp 1920w, /site-assets/eb8615f5b566f7db.webp 2048w, /site-assets/eb8615f5b566f7db.webp 3840w" src="/site-assets/eb8615f5b566f7db.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Sprunki Sandbox: Ragdoll Playground Mode</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/fnf-vs-bob-literally-every-fnf-mod-ever">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="FNF: Vs Bob (Literally Every FNF Mod Ever)" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/540bd8e1ce6b4d24.webp 160w, /site-assets/38eb339ad98bab30.webp 240w, /site-assets/d70df8e798608cb1.webp 320w, /site-assets/d70df8e798608cb1.webp 328w, /site-assets/d70df8e798608cb1.webp 492w, /site-assets/d70df8e798608cb1.webp 656w, /site-assets/d70df8e798608cb1.webp 1200w, /site-assets/d70df8e798608cb1.webp 1920w, /site-assets/d70df8e798608cb1.webp 2048w, /site-assets/d70df8e798608cb1.webp 3840w" src="/site-assets/d70df8e798608cb1.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">FNF: Vs Bob (Literally Every FNF Mod Ever)</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Casual</span>
                      <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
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
            <a className="GameCard_link__t5f9a" href="/game/idle-restaurant-tycoon">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/47ed07d48b25de02.webp" srcSet="/site-assets/47ed07d48b25de02.webp 160w, /site-assets/e35875bf86c9e9c6.webp 240w, /site-assets/9305941c21773d45.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Idle Restaurant Tycoon" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Idle Restaurant Tycoon</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 6.1</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/food-truck-cooking-games">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/4d5b7ef4cc4d587e.webp" srcSet="/site-assets/4d5b7ef4cc4d587e.webp 160w, /site-assets/f1c10d45b62a7dcb.webp 240w, /site-assets/d020cccbf444f10e.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Food Truck: Cooking Games" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Food Truck: Cooking Games</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/stickman-bridge-constructor">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/2898a003eab282be.webp" srcSet="/site-assets/2898a003eab282be.webp 160w, /site-assets/e8ff32afb0c26f2b.webp 240w, /site-assets/7478601a08e01fb9.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Stickman Bridge Constructor" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Stickman Bridge Constructor</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/cut-the-rope-experiments">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e68156e88009dee9.webp" srcSet="/site-assets/e68156e88009dee9.webp 160w, /site-assets/c564ba4bffec496e.webp 240w, /site-assets/b3b7ffa599dfb40e.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Cut the Rope: Experiments" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Cut the Rope: Experiments</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/cats-love-cake">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d40159a45e22ba39.webp" srcSet="/site-assets/d40159a45e22ba39.webp 160w, /site-assets/f1dd023c0d7a73cd.webp 240w, /site-assets/9c8431ab6acebe97.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Cats Love Cake" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Cats Love Cake</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/papas-donuteria">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/53945c3f65d075d2.webp" srcSet="/site-assets/53945c3f65d075d2.webp 160w, /site-assets/55d260e97f75c0af.webp 240w, /site-assets/a86b736bfa2f39a2.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Papa's Donuteria" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Papa's Donuteria</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/push-noob">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/f43034e432fcc0eb.webp" srcSet="/site-assets/f43034e432fcc0eb.webp 160w, /site-assets/92397fb889c79df2.webp 240w, /site-assets/cd8f16eae22d12f9.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Push Noob" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Push Noob</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/idle-ants">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/f56e6f9431dcf3a0.webp" srcSet="/site-assets/f56e6f9431dcf3a0.webp 160w, /site-assets/f9adfcfff32883a3.webp 240w, /site-assets/12aa7b206e50df43.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Idle Ants" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Idle Ants</span>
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
                  <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Dress Up" data-text="Dress Up" href="/tags/dress-up" target="_self">Dress Up</a>
                </div>
              </div>
              <div className="Description_headerLikesWrap__0T7cu">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>18</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>4</span>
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
                  <span className="Description_label__KFclw">8.1</span>
                  <span className="Description_subLabel__TYkW7">22 votes</span>
                </div>
              </div>
            </div>
            <h1 className="Description_gameTitle__idxip">South Park Avatar Creator</h1>
            <div className="Description_categoryBlock__oDiTU Description_categoryBlockBelowTitle__r2JEL">
              <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Casual" data-text="Casual" href="/categories/casual" target="_self">Casual</a>
              <span>/</span>
              <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Dress Up" data-text="Dress Up" href="/tags/dress-up" target="_self">Dress Up</a>
            </div>
            <div className="Description_textDescription__sQZF_ Description_collapsed__yB_gl">
              <p>South Park Avatar Creator is a fun and simple avatar creation game where players can create their very own South Park character. The game offers a playful and interactive experience, allowing fans of the iconic TV show "South Park" to dive into the show's universe and design unique characters in its signature style.</p>
              <h2>How to play South Park Avatar Creator?</h2>
              <ol>
                <li><strong>Start Creating:</strong> Once the game loads, you'll be presented with an almost naked character looking like Butters. You can tap on the randomize button to see some examples of what could be, or feel free to just start selecting customization options yourself and bringing your creation to life!</li>
                <li><strong>Save and Share:</strong> Once you're happy with your creation, you can save it. There might be options to download the avatar to your device, or to share it directly on social media platforms. Note that you may need to agree to certain terms of use, especially regarding the sharing and usage of the avatar.</li>
                <li><strong>Use Your Avatar:</strong> You can use your South Park avatar as a profile picture on various social media platforms, forums, or anywhere else you'd like to show off your creative work!</li>
              </ol>
              <h2>What are the controls for South Park Avatar Creator?</h2>
              <ul>
                <li>Use your mouse or touch screen to select and apply different customization features</li>
                <li>Click on various menu options to change aspects like hairstyle, clothing, and accessories</li>
              </ul>
              <h2>Features</h2>
              <ul>
                <li><strong>Character customization:</strong> Choose from various hairstyles, facial features, clothing, and accessories</li>
                <li><strong>Gender and skin color selection: </strong>Personalize your avatar even further</li>
                <li><strong>Save and download:</strong> Create and save your avatar as a PNG file for use across social media or other platforms</li>
                <li><strong>Accessible on multiple devices:</strong> Play on PC, web browsers, or mobile devices</li>
                <li><strong>Engaging and interactive:</strong> A fun way to connect with the South Park universe</li>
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
                  <p className="AboutGame_value__PMQmF">February 2024</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Developer</p>
                  <p className="AboutGame_value__PMQmF">South Park Studios</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Platform</p>
                  <p className="AboutGame_value__PMQmF">All devices</p>
                </div>
              </div>
              <div className="AboutGame_tags__eiMS_">
                <p className="AboutGame_title__aexEa">Tags</p>
                <div className="AboutGame_tagsWrapper__Fx3Ce">
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/dress-up">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Dress Up" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/f25968135967ac4c.png 1x" src="/site-assets/f25968135967ac4c.png" />
                    <p className="TagCard_name__rklaa">Dress Up</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/mouse">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Mouse" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/522d342b1b22b8ce.webp 1x" src="/site-assets/522d342b1b22b8ce.webp" />
                    <p className="TagCard_name__rklaa">Mouse</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <section className="RelatedGames_container__Aijbd" aria-labelledby="related-games-heading">
            <h2 className="RelatedGames_title__qxhj_" id="related-games-heading">Games like South Park Avatar Creator</h2>
            <p className="RelatedGames_intro__TTST3">More Dress Up and Casual games to play next, straight in the browser.</p>
            <ul className="RelatedGames_list__fAhHK">
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/geometry-dash-wave-spam">Geometry Dash Wave Spam</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/get-yoked">GET YOKED</a>
                <span className="RelatedGames_meta__f5r2S">Sports · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/wacky-flip">Wacky Flip</a>
                <span className="RelatedGames_meta__f5r2S">Sports · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/president-simulator">President Simulator</a>
                <span className="RelatedGames_meta__f5r2S">Clicker · 8.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/watermelon-suika-game">Watermelon Suika Game</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/i-want-watermelon">I Want Watermelon</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/hello-kitty-fan-room">Hello Kitty Fan Room</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/battalion-commander-1917">Battalion Commander 1917</a>
                <span className="RelatedGames_meta__f5r2S">Shooting · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/icy-purple-head-3">Icy Purple Head 3</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/god-of-light">God of Light</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 8.7/10</span>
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
                <a className="RelatedGames_link___9Iis" href="/game/fnf-starlight-mayhem">FNF: Starlight Mayhem (Vs. CJ)</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/sprunki-sandbox-ragdoll-playground-mode">Sprunki Sandbox: Ragdoll Playground Mode</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/fnf-vs-bob-literally-every-fnf-mod-ever">FNF: Vs Bob (Literally Every FNF Mod Ever)</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/minecraft-tower-defense">Minecraft Tower Defense</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/poker-with-friends">Poker with Friends</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/happy-room">Happy Room</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/sprunki-phase-4">Sprunki Phase 4</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.9/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/fnf-funkadelix">FNF: FUNKADELIX</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/monster-girls-back-to-school">Monster Girls Back to School</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/struckd-3d-game-creator">Struckd: 3D Game Creator</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 8.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/kogama-cubecraft">Kogama Cubecraft</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.1/10</span>
              </li>
            </ul>
          </section>
        </div>
        <div className="SingleGame_rightFromDescriptionGames__3zlB2">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/zoocraft">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/b7ed9a98a3c3d4ac.webp" srcSet="/site-assets/b7ed9a98a3c3d4ac.webp 160w, /site-assets/6f30271aa6452cad.webp 240w, /site-assets/f21e961929041bd7.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="ZooCraft" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">ZooCraft</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/eggy-car">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3b0413a9c9ea4505.webp" srcSet="/site-assets/3b0413a9c9ea4505.webp 160w, /site-assets/8336516ee7c17c50.webp 240w, /site-assets/784cde0e76673d53.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Eggy Car" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Eggy Car</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-vs-hypno-s-lullaby">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/f75fdb2dd34c1aa0.webp" srcSet="/site-assets/f75fdb2dd34c1aa0.webp 160w, /site-assets/8d300b9a97703877.webp 240w, /site-assets/1bef8e69dc0e247a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF vs Hypno's Lullaby" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF vs Hypno's Lullaby</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/hello-kitty-dress-up">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/2d497b1f83e7021e.webp" srcSet="/site-assets/2d497b1f83e7021e.webp 160w, /site-assets/bf72048841b97f6e.webp 240w, /site-assets/5612c546f8dcd206.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hello Kitty Dress Up" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hello Kitty Dress Up</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.1</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/friday-night-funkin-2-players">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/de2fa9fff7fd5b98.webp" srcSet="/site-assets/de2fa9fff7fd5b98.webp 160w, /site-assets/ea2763d81902043d.webp 240w, /site-assets/eb85b0b87759d4dd.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Friday Night Funkin': 2 Players" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Friday Night Funkin': 2 Players</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/tiny-fishing">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/db5cd9e6bef6d069.webp" srcSet="/site-assets/db5cd9e6bef6d069.webp 160w, /site-assets/191d10e697224523.webp 240w, /site-assets/7e52f304027073cc.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Tiny Fishing" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Tiny Fishing</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-broken-moon">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/18195ffdc3e47652.webp" srcSet="/site-assets/18195ffdc3e47652.webp 160w, /site-assets/b247da8d75d148a8.webp 240w, /site-assets/5af423f3d1c1c4b3.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Broken Moon" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: Broken Moon</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/construct-a-bridge">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/1454dcd7ae63144c.webp" srcSet="/site-assets/1454dcd7ae63144c.webp 160w, /site-assets/4bf3b98c7e7d5afc.webp 240w, /site-assets/3ff70e2e48605fb5.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Construct a Bridge" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Construct a Bridge</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.1</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/murder-mafia">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0483be9800ae3633.webp" srcSet="/site-assets/0483be9800ae3633.webp 160w, /site-assets/4499f7d7199ad6f5.webp 240w, /site-assets/af1baa5f0f5d9319.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Murder Mafia" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Murder Mafia</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/pointer-pointer">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/4b651a2fcfb1ffdf.webp" srcSet="/site-assets/4b651a2fcfb1ffdf.webp 160w, /site-assets/c1c2f720408bec95.webp 240w, /site-assets/60f289e19554ca43.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pointer Pointer" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Pointer Pointer</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/bloons-tower-defense">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/2088f36f82ad80b7.webp" srcSet="/site-assets/2088f36f82ad80b7.webp 160w, /site-assets/e46e98bdb1b1549a.webp 240w, /site-assets/eac1e743bd189532.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Bloons Tower Defense" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Bloons Tower Defense</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-friday-night-vibin">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/1025de4b4504d229.webp" srcSet="/site-assets/1025de4b4504d229.webp 160w, /site-assets/c87a4917fca56047.webp 240w, /site-assets/29fd557b8ac56a84.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Friday Night Vibin'" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: Friday Night Vibin'</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mindustry-classic">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/7ce1145f8f615a55.webp" srcSet="/site-assets/7ce1145f8f615a55.webp 160w, /site-assets/13fd3f2af5d4c2cc.webp 240w, /site-assets/a847d64b8d23f5e6.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mindustry Classic" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mindustry Classic</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/fnf-mid-fight-masses">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3bcb9f5767b699af.webp" srcSet="/site-assets/3bcb9f5767b699af.webp 160w, /site-assets/47b8b67e9b4d5783.webp 240w, /site-assets/43b7bcc608ef48eb.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Mid-Fight Masses" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">FNF: Mid-Fight Masses</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/cake-merge-2">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/5a99b9dde3868458.webp" srcSet="/site-assets/5a99b9dde3868458.webp 160w, /site-assets/42057ab7a9256b98.webp 240w, /site-assets/fe436af28fb72387.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Cake Merge 2" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Cake Merge 2</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/hide-and-build-a-bridge">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/ab3a460f5517b6de.webp" srcSet="/site-assets/ab3a460f5517b6de.webp 160w, /site-assets/8584dbf5e9b98e6b.webp 240w, /site-assets/3a7585650bf7edb7.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hide and Build a Bridge!" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hide and Build a Bridge!</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Casual</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/161f8361b85cd20e.webp" srcSet="/site-assets/161f8361b85cd20e.webp 328w, /site-assets/6f3c8b721a3ec155.webp 492w, /site-assets/80059921ff9d9401.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Flip Duel" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/6b2137a9d95697f1.webp" srcSet="/site-assets/6b2137a9d95697f1.webp 160w, /site-assets/2d77c4656f81c27b.webp 240w, /site-assets/d0f8484fdf0966b9.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fashion Fiesta" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/29730b9e9d15d04d.webp" srcSet="/site-assets/29730b9e9d15d04d.webp 160w, /site-assets/4dec7691a6e83b0e.webp 240w, /site-assets/c9a4fbd373057872.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SnakeArea.io" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/84d9f891ee7b7fb9.webp" srcSet="/site-assets/84d9f891ee7b7fb9.webp 160w, /site-assets/e16f20efdd3bab62.webp 240w, /site-assets/50558b699c2d6564.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Paint or Hunt" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/34f25a363b4eea55.webp" srcSet="/site-assets/34f25a363b4eea55.webp 160w, /site-assets/767af9162bde1041.webp 240w, /site-assets/96584d04bb290129.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pizza Tower" loading="lazy" decoding="async" />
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/a907b0ce61549e06.webp" srcSet="/site-assets/a907b0ce61549e06.webp 328w, /site-assets/9c002c1ee7b22b0d.webp 492w, /site-assets/4535546da4dd32fd.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Slope" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/ea1fa5736bd44e70.webp" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w, /site-assets/c7f000862bc141d1.webp 240w, /site-assets/5de54ba0ab266e90.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/90dcd3db80695c06.webp" srcSet="/site-assets/90dcd3db80695c06.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/c6a416654eaa0251.webp" srcSet="/site-assets/c6a416654eaa0251.webp 160w, /site-assets/2ee8e80908329346.webp 240w, /site-assets/8e8d9a5c4f060644.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wacky Flip" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b0516137ded5bb09.webp" srcSet="/site-assets/b0516137ded5bb09.webp 160w, /site-assets/19750d93cb7f3544.webp 240w, /site-assets/e0f78dc65e07cf9b.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snow Rider 3D" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/0e89b0b34320dac1.webp" srcSet="/site-assets/0e89b0b34320dac1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Veck.io" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/080b93c470778100.webp" srcSet="/site-assets/080b93c470778100.webp 160w, /site-assets/bac4b36591dbcbec.webp 240w, /site-assets/90b0b52840ff61dc.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GET YOKED" loading="lazy" decoding="async" />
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
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/game/south-park-avatar-creator" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/game/south-park-avatar-creator" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/game/south-park-avatar-creator" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/game/south-park-avatar-creator" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/game/south-park-avatar-creator" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/game/south-park-avatar-creator" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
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
{activeSlide0 === 3 && <Fragment key={3}>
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
    <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" enterKeyHint="search" />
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
      <button className="MenuItem_container__29P70" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 4) % 4); }}>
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
            <a className="GameCard_link__t5f9a" href="/game/stacktris-fancade">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Stacktris (Fancade)" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/d31257927b414551.webp 320w, /site-assets/d31257927b414551.webp 328w, /site-assets/d31257927b414551.webp 492w, /site-assets/d31257927b414551.webp 656w, /site-assets/d31257927b414551.webp 1200w, /site-assets/d31257927b414551.webp 1920w, /site-assets/d31257927b414551.webp 2048w, /site-assets/d31257927b414551.webp 3840w" src="/site-assets/d31257927b414551.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Stacktris (Fancade)</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/ludo-king">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Ludo King" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/98681c00fb282dbf.webp 320w, /site-assets/98681c00fb282dbf.webp 328w, /site-assets/98681c00fb282dbf.webp 492w, /site-assets/98681c00fb282dbf.webp 656w, /site-assets/98681c00fb282dbf.webp 1200w, /site-assets/98681c00fb282dbf.webp 1920w, /site-assets/98681c00fb282dbf.webp 2048w, /site-assets/98681c00fb282dbf.webp 3840w" src="/site-assets/98681c00fb282dbf.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Ludo King</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/anti-wordle">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Anti-Wordle" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/67ed265db223f2d2.webp 320w, /site-assets/67ed265db223f2d2.webp 328w, /site-assets/67ed265db223f2d2.webp 492w, /site-assets/67ed265db223f2d2.webp 656w, /site-assets/67ed265db223f2d2.webp 1200w, /site-assets/67ed265db223f2d2.webp 1920w, /site-assets/67ed265db223f2d2.webp 2048w, /site-assets/67ed265db223f2d2.webp 3840w" src="/site-assets/67ed265db223f2d2.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Anti-Wordle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/four-colors">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Four Colors" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/bd414dfb4ca16ca6.webp 320w, /site-assets/bd414dfb4ca16ca6.webp 328w, /site-assets/bd414dfb4ca16ca6.webp 492w, /site-assets/bd414dfb4ca16ca6.webp 656w, /site-assets/bd414dfb4ca16ca6.webp 1200w, /site-assets/bd414dfb4ca16ca6.webp 1920w, /site-assets/bd414dfb4ca16ca6.webp 2048w, /site-assets/bd414dfb4ca16ca6.webp 3840w" src="/site-assets/bd414dfb4ca16ca6.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Four Colors</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/water-sort-puzzle">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Water Sort Puzzle" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/77e248af9501505e.webp 320w, /site-assets/77e248af9501505e.webp 328w, /site-assets/77e248af9501505e.webp 492w, /site-assets/77e248af9501505e.webp 656w, /site-assets/77e248af9501505e.webp 1200w, /site-assets/77e248af9501505e.webp 1920w, /site-assets/77e248af9501505e.webp 2048w, /site-assets/77e248af9501505e.webp 3840w" src="/site-assets/77e248af9501505e.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Water Sort Puzzle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/heardle-60s">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Heardle 60s" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c49142c07663ae1c.webp 320w, /site-assets/c49142c07663ae1c.webp 328w, /site-assets/c49142c07663ae1c.webp 492w, /site-assets/c49142c07663ae1c.webp 656w, /site-assets/c49142c07663ae1c.webp 1200w, /site-assets/c49142c07663ae1c.webp 1920w, /site-assets/c49142c07663ae1c.webp 2048w, /site-assets/c49142c07663ae1c.webp 3840w" src="/site-assets/c49142c07663ae1c.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Heardle 60s</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 6.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/home-makeover-hidden-object">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Home Makeover Hidden Object" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/3a31f27866dc9505.webp 320w, /site-assets/3a31f27866dc9505.webp 328w, /site-assets/3a31f27866dc9505.webp 492w, /site-assets/3a31f27866dc9505.webp 656w, /site-assets/3a31f27866dc9505.webp 1200w, /site-assets/3a31f27866dc9505.webp 1920w, /site-assets/3a31f27866dc9505.webp 2048w, /site-assets/3a31f27866dc9505.webp 3840w" src="/site-assets/3a31f27866dc9505.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Home Makeover Hidden Object</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.1</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mahjong-match">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Mahjong Match" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6efb0765de6a5d0a.webp 320w, /site-assets/6efb0765de6a5d0a.webp 328w, /site-assets/6efb0765de6a5d0a.webp 492w, /site-assets/6efb0765de6a5d0a.webp 656w, /site-assets/6efb0765de6a5d0a.webp 1200w, /site-assets/6efb0765de6a5d0a.webp 1920w, /site-assets/6efb0765de6a5d0a.webp 2048w, /site-assets/6efb0765de6a5d0a.webp 3840w" src="/site-assets/6efb0765de6a5d0a.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mahjong Match</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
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
                  <div className="Frame_wgAdGameWrapper__Suwy7" id="gameBlockAdvertisingWGWrapper">
                    <div style={{ display: "none" }} id="wgAd7245r9if" data-wgplayer="true" />
                  </div>
                </div>
              </div>
              <div className="PlayButton_container__MiBq1">
                <div className="PlayButton_imgBackground__Yldp3">
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Game Riddle School 4 preview" decoding="async" sizes="832px" srcSet="/site-assets/b5cb069f28a012a2.webp 656w, /site-assets/b5cb069f28a012a2.webp 1200w, /site-assets/b5cb069f28a012a2.webp 1920w, /site-assets/b5cb069f28a012a2.webp 2048w, /site-assets/b5cb069f28a012a2.webp 3840w" src="/site-assets/b5cb069f28a012a2.webp" />
                </div>
                <div className="PlayButton_contentContainer__iaiRH">
                  <div className="PlayButton_imageContainer__xeWej">
                    <img className="PlayButton_smallImg__Rr1wP" style={{ color: "transparent" }} alt="Game Riddle School 4 preview" width="160" height="96" decoding="async" srcSet="/site-assets/251f5574e2359b58.webp 2x" src="/site-assets/251f5574e2359b58.webp" />
                  </div>
                  <h3 className="PlayButton_title__j4bUo">Riddle School 4</h3>
                  <button className="PlayButton_btnContainer__DSUNb" id="game-page-play-now-btn" aria-busy="false">
                    <span className="PlayButton_iconAnimationWrapper__uFvD7" aria-hidden="true">
                      <svg width="46" height="46" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M23 .25C10.456.25.25 10.456.25 23S10.456 45.75 23 45.75 45.75 35.544 45.75 23 35.544.25 23 .25Zm8.178 23.767L18.66 31.58a1.179 1.179 0 0 1-1.785-1.018V15.44a1.178 1.178 0 0 1 1.785-1.018l12.518 7.562a1.19 1.19 0 0 1 0 2.034Z" fill="#fff" />
                      </svg>
                      <span className="PlayButton_spinnerWrapper__uDhjE" />
                    </span>
                    <span className="PlayButton_btnText__81nj6">Play now</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="Controls_container__jCI56">
              <p className="Controls_titleBlock__d_IAj">Riddle School 4</p>
              <div className="Controls_controls__P2fsw">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>37</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>9</span>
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
                </div>
              </div>
            </div>
          </div>
          <div className="SingleGame_underGame__Ly98t">
            <div className="SingleGame_underGameLeft__92NWV">
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_underGameLeftCard__ElLkr">
                <a className="GameCard_link__t5f9a" href="/game/tomb-of-the-mask">
                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/734fed416445a23f.webp" srcSet="/site-assets/734fed416445a23f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Tomb Of The Mask" loading="lazy" decoding="async" />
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
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/e7bc425913b63ed3.webp" srcSet="/site-assets/e7bc425913b63ed3.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny 2 Original" loading="lazy" decoding="async" />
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
                  <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Moto X3M Original" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/bd99c25a41b0af9b.webp 320w, /site-assets/bd99c25a41b0af9b.webp 328w, /site-assets/bd99c25a41b0af9b.webp 492w, /site-assets/bd99c25a41b0af9b.webp 656w, /site-assets/bd99c25a41b0af9b.webp 1200w, /site-assets/bd99c25a41b0af9b.webp 1920w, /site-assets/bd99c25a41b0af9b.webp 2048w, /site-assets/bd99c25a41b0af9b.webp 3840w" src="/site-assets/bd99c25a41b0af9b.webp" />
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
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/geometry-dash-wave-spam">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Geometry Dash Wave Spam" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/2f43793b537164ab.webp 160w, /site-assets/3112ba4bdc9fbab7.webp 240w, /site-assets/c0c1f8455ba75b68.webp 320w, /site-assets/c0c1f8455ba75b68.webp 328w, /site-assets/c0c1f8455ba75b68.webp 492w, /site-assets/c0c1f8455ba75b68.webp 656w, /site-assets/c0c1f8455ba75b68.webp 1200w, /site-assets/c0c1f8455ba75b68.webp 1920w, /site-assets/c0c1f8455ba75b68.webp 2048w, /site-assets/c0c1f8455ba75b68.webp 3840w" src="/site-assets/c0c1f8455ba75b68.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Geometry Dash Wave Spam</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Arcade</span>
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
                  <a className="GameCard_link__t5f9a" href="/game/anime-couple-avatar-maker">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Anime Couple: Avatar Maker" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/daafcd25172a25e2.webp 320w, /site-assets/daafcd25172a25e2.webp 328w, /site-assets/daafcd25172a25e2.webp 492w, /site-assets/daafcd25172a25e2.webp 656w, /site-assets/daafcd25172a25e2.webp 1200w, /site-assets/daafcd25172a25e2.webp 1920w, /site-assets/daafcd25172a25e2.webp 2048w, /site-assets/daafcd25172a25e2.webp 3840w" src="/site-assets/daafcd25172a25e2.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Anime Couple: Avatar Maker</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Beauty</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/scary-maze">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Scary Maze" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/8ee4a9eab3c5fb27.webp 320w, /site-assets/8ee4a9eab3c5fb27.webp 328w, /site-assets/8ee4a9eab3c5fb27.webp 492w, /site-assets/8ee4a9eab3c5fb27.webp 656w, /site-assets/8ee4a9eab3c5fb27.webp 1200w, /site-assets/8ee4a9eab3c5fb27.webp 1920w, /site-assets/8ee4a9eab3c5fb27.webp 2048w, /site-assets/8ee4a9eab3c5fb27.webp 3840w" src="/site-assets/8ee4a9eab3c5fb27.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Scary Maze</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Arcade</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.1</span>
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
                  <a className="GameCard_link__t5f9a" href="/game/mindustry-classic">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/7ce1145f8f615a55.webp" srcSet="/site-assets/7ce1145f8f615a55.webp 160w, /site-assets/13fd3f2af5d4c2cc.webp 240w, /site-assets/a847d64b8d23f5e6.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mindustry Classic" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Mindustry Classic</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Casual</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/garfield-s-scary-scavenger-hunt">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/5f712bf268be6381.webp" srcSet="/site-assets/5f712bf268be6381.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Garfield's Scary Scavenger Hunt" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Garfield's Scary Scavenger Hunt</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Adventure</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/riddle-school-5">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/6e9a3711ad46437b.webp" srcSet="/site-assets/6e9a3711ad46437b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Riddle School 5" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Riddle School 5</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/dynamons-9">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/014dca9bcd864930.webp" srcSet="/site-assets/014dca9bcd864930.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Dynamons 9" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Dynamons 9</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Adventure</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/italian-brainrot-jigsaw">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/2e8823d7b8414ab6.webp" srcSet="/site-assets/2e8823d7b8414ab6.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Italian Brainrot Jigsaw" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Italian Brainrot Jigsaw</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                        <span className="GameCard_captionRating__QOWX9">★ 7.6</span>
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
                <a className="GameCard_link__t5f9a" href="/game/the-visitor">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="The Visitor" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/66bc12f82323a793.webp 320w, /site-assets/66bc12f82323a793.webp 328w, /site-assets/66bc12f82323a793.webp 492w, /site-assets/66bc12f82323a793.webp 656w, /site-assets/66bc12f82323a793.webp 1200w, /site-assets/66bc12f82323a793.webp 1920w, /site-assets/66bc12f82323a793.webp 2048w, /site-assets/66bc12f82323a793.webp 3840w" src="/site-assets/66bc12f82323a793.webp" />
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
                <a className="GameCard_link__t5f9a" href="/game/dreader">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Dreader" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/a9f7f94d72663be8.webp 320w, /site-assets/a9f7f94d72663be8.webp 328w, /site-assets/a9f7f94d72663be8.webp 492w, /site-assets/a9f7f94d72663be8.webp 656w, /site-assets/a9f7f94d72663be8.webp 1200w, /site-assets/a9f7f94d72663be8.webp 1920w, /site-assets/a9f7f94d72663be8.webp 2048w, /site-assets/a9f7f94d72663be8.webp 3840w" src="/site-assets/a9f7f94d72663be8.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Dreader</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/thief-puzzle">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Thief Puzzle" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6b5ac46bcaa19924.webp 320w, /site-assets/6b5ac46bcaa19924.webp 328w, /site-assets/6b5ac46bcaa19924.webp 492w, /site-assets/6b5ac46bcaa19924.webp 656w, /site-assets/6b5ac46bcaa19924.webp 1200w, /site-assets/6b5ac46bcaa19924.webp 1920w, /site-assets/6b5ac46bcaa19924.webp 2048w, /site-assets/6b5ac46bcaa19924.webp 3840w" src="/site-assets/6b5ac46bcaa19924.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Thief Puzzle</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/merge-galaxy">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Merge Galaxy" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/462f8a3b2539028a.webp 320w, /site-assets/462f8a3b2539028a.webp 328w, /site-assets/462f8a3b2539028a.webp 492w, /site-assets/462f8a3b2539028a.webp 656w, /site-assets/462f8a3b2539028a.webp 1200w, /site-assets/462f8a3b2539028a.webp 1920w, /site-assets/462f8a3b2539028a.webp 2048w, /site-assets/462f8a3b2539028a.webp 3840w" src="/site-assets/462f8a3b2539028a.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Merge Galaxy</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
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
            <a className="GameCard_link__t5f9a" href="/game/wordmeister">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/10ed51e446dbd4d2.webp" srcSet="/site-assets/10ed51e446dbd4d2.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wordmeister" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Wordmeister</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/jewel-shuffle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/8c94d9d7636ddee7.webp" srcSet="/site-assets/8c94d9d7636ddee7.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Jewel Shuffle" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Jewel Shuffle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/pirates-story-match">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/130b6f17743b659a.webp" srcSet="/site-assets/130b6f17743b659a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pirates Story Match" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Pirates Story Match</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/100-doors-escape-room">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e0529cd4db00c5de.webp" srcSet="/site-assets/e0529cd4db00c5de.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="100 Doors Escape Room" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">100 Doors Escape Room</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/water-dig-rescue">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/67055dd988a49225.webp" srcSet="/site-assets/67055dd988a49225.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Water Dig Rescue" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Water Dig Rescue</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/mahjong-dogs">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/9b1acc7f5afedd04.webp" srcSet="/site-assets/9b1acc7f5afedd04.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mahjong Dogs" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Mahjong Dogs</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/train-2048">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0a1999d0210fdf82.webp" srcSet="/site-assets/0a1999d0210fdf82.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Train 2048" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Train 2048</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/travle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/f1eeafff164b3598.webp" srcSet="/site-assets/f1eeafff164b3598.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Travle" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Travle</span>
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
                  <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Escape" data-text="Escape" href="/tags/escape" target="_self">Escape</a>
                </div>
              </div>
              <div className="Description_headerLikesWrap__0T7cu">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>37</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>9</span>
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
                  <span className="Description_label__KFclw">8.0</span>
                  <span className="Description_subLabel__TYkW7">46 votes</span>
                </div>
              </div>
            </div>
            <h1 className="Description_gameTitle__idxip">Riddle School 4</h1>
            <div className="Description_categoryBlock__oDiTU Description_categoryBlockBelowTitle__r2JEL">
              <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">Puzzle</a>
              <span>/</span>
              <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Escape" data-text="Escape" href="/tags/escape" target="_self">Escape</a>
            </div>
            <div className="Description_textDescription__sQZF_ Description_collapsed__yB_gl">
              <p>Riddle School 4 is the fourth installment in the popular Riddle School series. In this game, you continue the adventures of Phil Eggtree as he tries to escape from his school. However, this game takes an unexpected turn that surprises many players.</p>
              <h2>How to play Riddle School 4?</h2>
              <p>In Riddle School 4, you again control Phil Eggtree, the protagonist, as he attempts to escape from his school once again. The gameplay involves clicking around the environment to interact with objects and solve puzzles.</p>
              <p>To begin, click on objects and characters to interact with them. You'll need to use your problem-solving skills to figure out how to escape the school. Pay attention to the clues scattered around, as they will help you progress. The game is known for its humor and unexpected ending, which challenges the typical format of escape games.</p>
              <h2>What are the controls for Riddle School 4?</h2>
              <ul>
                <li><strong>Mouse</strong>: Use the mouse to point and click on objects and characters to interact with them.</li>
                <li><strong>Left Click</strong>: Select objects, interact with items, and move through dialogue.</li>
              </ul>
              <h2>Features</h2>
              <ul>
                <li>Surprising twist ending</li>
                <li>Humor and unique dialogue</li>
                <li>Interactive environment</li>
                <li>Classic point-and-click mechanics</li>
              </ul>
              <h2>Check out other games in this series as well:</h2>
              <ul>
                <li>
                  <a href="/game/riddle-school" target="_self">Riddle School</a>
                </li>
                <li>
                  <a href="/game/riddle-school-2" target="_self">Riddle School 2</a>
                </li>
                <li>
                  <a href="/game/riddle-school-3" target="_self">Riddle School 3</a>
                </li>
                <li>
                  <a href="/game/riddle-school-5" target="_self">Riddle School 5</a>
                </li>
                <li>
                  <a href="/game/riddle-transfer" target="_self">Riddle Transfer</a>
                </li>
                <li>
                  <a href="/game/riddle-transfer-2" target="_self">Riddle Transfer 2</a>
                </li>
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
                  <p className="AboutGame_value__PMQmF">June 2024</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Developer</p>
                  <p className="AboutGame_value__PMQmF">JonBro</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Platform</p>
                  <p className="AboutGame_value__PMQmF">All devices</p>
                </div>
              </div>
              <div className="AboutGame_tags__eiMS_">
                <p className="AboutGame_title__aexEa">Tags</p>
                <div className="AboutGame_tagsWrapper__Fx3Ce">
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/point-and-click">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Point and Click" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/7811390f51ed540b.png 1x" src="/site-assets/7811390f51ed540b.png" />
                    <p className="TagCard_name__rklaa">Point and Click</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/mouse">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Mouse" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/522d342b1b22b8ce.webp 1x" src="/site-assets/522d342b1b22b8ce.webp" />
                    <p className="TagCard_name__rklaa">Mouse</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/escape">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Escape" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/a4985ad1eb20edb5.png 1x" src="/site-assets/a4985ad1eb20edb5.png" />
                    <p className="TagCard_name__rklaa">Escape</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/flash">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Flash" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/6375056aa96a11a0.webp 1x" src="/site-assets/6375056aa96a11a0.webp" />
                    <p className="TagCard_name__rklaa">Flash</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/classic">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Classic" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/2b8c8ee885a9dfa9.webp 1x" src="/site-assets/2b8c8ee885a9dfa9.webp" />
                    <p className="TagCard_name__rklaa">Classic</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/unblocked">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Unblocked" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/97316311da78c98b.jpg 1x" src="/site-assets/97316311da78c98b.jpg" />
                    <p className="TagCard_name__rklaa">Unblocked</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <section className="RelatedGames_container__Aijbd" aria-labelledby="related-games-heading">
            <h2 className="RelatedGames_title__qxhj_" id="related-games-heading">Games like Riddle School 4</h2>
            <p className="RelatedGames_intro__TTST3">More Escape and Puzzle games to play next, straight in the browser.</p>
            <ul className="RelatedGames_list__fAhHK">
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/moto-x3m-original">Moto X3M Original</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/geometry-dash-wave-spam">Geometry Dash Wave Spam</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/slope">Slope</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/anime-couple-avatar-maker">Anime Couple: Avatar Maker</a>
                <span className="RelatedGames_meta__f5r2S">Beauty · 8.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/scary-maze">Scary Maze</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 8.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/mindustry-classic">Mindustry Classic</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/garfield-s-scary-scavenger-hunt">Garfield's Scary Scavenger Hunt</a>
                <span className="RelatedGames_meta__f5r2S">Adventure · 9.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/riddle-school-5">Riddle School 5</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/dynamons-9">Dynamons 9</a>
                <span className="RelatedGames_meta__f5r2S">Adventure · 8.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/italian-brainrot-jigsaw">Italian Brainrot Jigsaw</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 7.6/10</span>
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
                <a className="RelatedGames_link___9Iis" href="/game/dreader">Dreader</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/thief-puzzle">Thief Puzzle</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 8.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/merge-galaxy">Merge Galaxy</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/stacktris-fancade">Stacktris (Fancade)</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 7.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/ludo-king">Ludo King</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/anti-wordle">Anti-Wordle</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 7.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/four-colors">Four Colors</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/water-sort-puzzle">Water Sort Puzzle</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/heardle-60s">Heardle 60s</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 6.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/home-makeover-hidden-object">Home Makeover Hidden Object</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 7.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/mahjong-match">Mahjong Match</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
            </ul>
          </section>
        </div>
        <div className="SingleGame_rightFromDescriptionGames__3zlB2">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/heardle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/06c75b2f8c41139b.webp" srcSet="/site-assets/06c75b2f8c41139b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Heardle" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Heardle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 5.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/the-worlds-easiest-quiz-game">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/89d24e7563a641ea.webp" srcSet="/site-assets/89d24e7563a641ea.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="The World's Easiest Quiz Game" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">The World's Easiest Quiz Game</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.1</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/one-line">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0fee28b846760950.webp" srcSet="/site-assets/0fee28b846760950.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="One Line" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">One Line</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/jewels-blitz-7">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/4b04b68946079568.webp" srcSet="/site-assets/4b04b68946079568.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Jewels Blitz 7" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Jewels Blitz 7</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/the-box-of-secrets">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/c7f519d0710967ea.webp" srcSet="/site-assets/c7f519d0710967ea.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="The Box of Secrets" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">The Box of Secrets</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/puzzle-blocks-classic">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/72e4627b3ff7620f.webp" srcSet="/site-assets/72e4627b3ff7620f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Puzzle Blocks Classic" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Puzzle Blocks Classic</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/trollface-quest-horror">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/6dadaee87b666102.webp" srcSet="/site-assets/6dadaee87b666102.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Trollface Quest: Horror" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Trollface Quest: Horror</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/magic-finger">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/9ac3e93506aa3945.webp" srcSet="/site-assets/9ac3e93506aa3945.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Magic Finger" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Magic Finger</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/riddle-school">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/c30e4351f017322b.webp" srcSet="/site-assets/c30e4351f017322b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Riddle School" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Riddle School</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/worldguessr">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/07c158b02662eb2f.webp" srcSet="/site-assets/07c158b02662eb2f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="WorldGuessr" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">WorldGuessr</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/rail-maze-puzzle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/edd1ff8247f6f373.webp" srcSet="/site-assets/edd1ff8247f6f373.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Rail Maze Puzzle" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Rail Maze Puzzle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/balls-lover-puzzle">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/b1112d866eed3c0e.webp" srcSet="/site-assets/b1112d866eed3c0e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Balls Lover Puzzle" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Balls Lover Puzzle</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 4.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/hexa-stack">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/7ef5ed2d65f502b2.webp" srcSet="/site-assets/7ef5ed2d65f502b2.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hexa Stack" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hexa Stack</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/wood-block-journey">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0ce589e0b7886da2.webp" srcSet="/site-assets/0ce589e0b7886da2.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wood Block Journey" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Wood Block Journey</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/blooming-gardens">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/8541f0c1ad1c165c.webp" srcSet="/site-assets/8541f0c1ad1c165c.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Blooming Gardens" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Blooming Gardens</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/bookworm">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/5ab2e35cb4281f2e.webp" srcSet="/site-assets/5ab2e35cb4281f2e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Bookworm" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Bookworm</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 5.7</span>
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/161f8361b85cd20e.webp" srcSet="/site-assets/161f8361b85cd20e.webp 328w, /site-assets/6f3c8b721a3ec155.webp 492w, /site-assets/80059921ff9d9401.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Flip Duel" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/6b2137a9d95697f1.webp" srcSet="/site-assets/6b2137a9d95697f1.webp 160w, /site-assets/2d77c4656f81c27b.webp 240w, /site-assets/d0f8484fdf0966b9.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fashion Fiesta" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/29730b9e9d15d04d.webp" srcSet="/site-assets/29730b9e9d15d04d.webp 160w, /site-assets/4dec7691a6e83b0e.webp 240w, /site-assets/c9a4fbd373057872.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SnakeArea.io" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/84d9f891ee7b7fb9.webp" srcSet="/site-assets/84d9f891ee7b7fb9.webp 160w, /site-assets/e16f20efdd3bab62.webp 240w, /site-assets/50558b699c2d6564.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Paint or Hunt" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/34f25a363b4eea55.webp" srcSet="/site-assets/34f25a363b4eea55.webp 160w, /site-assets/767af9162bde1041.webp 240w, /site-assets/96584d04bb290129.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pizza Tower" loading="lazy" decoding="async" />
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/a907b0ce61549e06.webp" srcSet="/site-assets/a907b0ce61549e06.webp 328w, /site-assets/9c002c1ee7b22b0d.webp 492w, /site-assets/4535546da4dd32fd.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Slope" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/ea1fa5736bd44e70.webp" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w, /site-assets/c7f000862bc141d1.webp 240w, /site-assets/5de54ba0ab266e90.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/90dcd3db80695c06.webp" srcSet="/site-assets/90dcd3db80695c06.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/c6a416654eaa0251.webp" srcSet="/site-assets/c6a416654eaa0251.webp 160w, /site-assets/2ee8e80908329346.webp 240w, /site-assets/8e8d9a5c4f060644.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wacky Flip" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b0516137ded5bb09.webp" srcSet="/site-assets/b0516137ded5bb09.webp 160w, /site-assets/19750d93cb7f3544.webp 240w, /site-assets/e0f78dc65e07cf9b.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snow Rider 3D" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/0e89b0b34320dac1.webp" srcSet="/site-assets/0e89b0b34320dac1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Veck.io" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/080b93c470778100.webp" srcSet="/site-assets/080b93c470778100.webp 160w, /site-assets/bac4b36591dbcbec.webp 240w, /site-assets/90b0b52840ff61dc.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GET YOKED" loading="lazy" decoding="async" />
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
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/game/riddle-school-4" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/game/riddle-school-4" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/game/riddle-school-4" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/game/riddle-school-4" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/game/riddle-school-4" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/game/riddle-school-4" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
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
          )}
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
            <h2 className="ShareModal_modalTitle___ng6A">Spread the joy, share Algerian Solitaire with your friends!</h2>
            <div className="ShareModal_linkField__KYDGC">
              <input readOnly aria-label="Share link" defaultValue="https://www.hahagames.com/game/algerian-solitaire" />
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
            <h2 className="ShareModal_modalTitle___ng6A">Spread the joy, share Algerian Solitaire with your friends!</h2>
            <div className="ShareModal_linkField__KYDGC">
              <input readOnly aria-label="Share link" defaultValue="https://www.hahagames.com/game/algerian-solitaire" />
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
