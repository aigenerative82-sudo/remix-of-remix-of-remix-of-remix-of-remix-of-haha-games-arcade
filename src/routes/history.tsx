import type { CSSProperties } from "react";
import { Fragment, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/game.radical-rappelling.css?raw";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Recently played 🕹️ HahaGames" },
      { name: "description", content: "🎮 Pick up where you left off: the games you played recently on HahaGames, saved on this device and ready to play again for free in your browser." },
      { property: "og:title", content: "Recently played 🕹️ HahaGames" },
      { property: "og:description", content: "🎮 Pick up where you left off: the games you played recently on HahaGames, saved on this device and ready to play again for free in your browser." },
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
        <div className="MenuItem_container__29P70 MenuItem_active__69OKb activeMenuItem">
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
    <div>
      <div>
        <h1>Recently played games</h1>
      </div>
      <div>
        <p>You haven't played any games recently (as far as we can tell). Play some on our site, and we'll display them here for easy access later.</p>
        <button className="Buttons_button__W2cCA Buttons_rounded__WNp8y" type="button">
          <p className="">Browse popular games</p>
        </button>
      </div>
      <div>
        <div className="LikedGames_container__xzXan">
          <div className="LikedGames_titleContainer__N_3zF">
            <a className="NavLink_link__TbASG" aria-label="You may like" data-text="You may like" href="/categories/popular" target="_self">
              <h2 className="LikedGames_title__Hmlid">You may like<svg width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"><path fill="url(#like_fire_svg__a)" d="M0 0h20v20H0z" /><defs><pattern id="like_fire_svg__a" patternContentUnits="objectBoundingBox" width="1" height="1"><use xlinkHref="#like_fire_svg__b" transform="scale(.00625)" /></pattern><image id="like_fire_svg__b" width="160" height="160" /></defs></svg></h2>
            </a>
            <a className="NavLink_link__TbASG LikedGames_seeAll___aqkV" data-text="See all" href="/categories/popular" target="_self">
              <p>See all</p>
            </a>
          </div>
          <div className="LikedGames_gamesContainer__1BiKn">
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/flip-duel">
                <div className="GameCardImage_wrapper__7uPLE">
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Flip Duel" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/75961090d6c654f4.webp 160w, /site-assets/5b608e6506e9af82.webp 240w, /site-assets/3cf3dd07ce4fa39a.webp 320w, /site-assets/3cf3dd07ce4fa39a.webp 328w, /site-assets/3cf3dd07ce4fa39a.webp 492w, /site-assets/3cf3dd07ce4fa39a.webp 656w, /site-assets/3cf3dd07ce4fa39a.webp 1200w, /site-assets/3cf3dd07ce4fa39a.webp 1920w, /site-assets/3cf3dd07ce4fa39a.webp 2048w, /site-assets/3cf3dd07ce4fa39a.webp 3840w" src="/site-assets/3cf3dd07ce4fa39a.webp" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/fashion-fiesta">
                <div className="GameCardImage_wrapper__7uPLE">
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Fashion Fiesta" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6b2137a9d95697f1.webp 160w, /site-assets/2d77c4656f81c27b.webp 240w, /site-assets/d0f8484fdf0966b9.webp 320w, /site-assets/d0f8484fdf0966b9.webp 328w, /site-assets/d0f8484fdf0966b9.webp 492w, /site-assets/d0f8484fdf0966b9.webp 656w, /site-assets/d0f8484fdf0966b9.webp 1200w, /site-assets/d0f8484fdf0966b9.webp 1920w, /site-assets/d0f8484fdf0966b9.webp 2048w, /site-assets/d0f8484fdf0966b9.webp 3840w" src="/site-assets/d0f8484fdf0966b9.webp" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/snakearea-io">
                <div className="GameCardImage_wrapper__7uPLE">
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="SnakeArea.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/29730b9e9d15d04d.webp 160w, /site-assets/4dec7691a6e83b0e.webp 240w, /site-assets/c9a4fbd373057872.webp 320w, /site-assets/c9a4fbd373057872.webp 328w, /site-assets/c9a4fbd373057872.webp 492w, /site-assets/c9a4fbd373057872.webp 656w, /site-assets/c9a4fbd373057872.webp 1200w, /site-assets/c9a4fbd373057872.webp 1920w, /site-assets/c9a4fbd373057872.webp 2048w, /site-assets/c9a4fbd373057872.webp 3840w" src="/site-assets/c9a4fbd373057872.webp" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/paint-or-hunt">
                <div className="GameCardImage_wrapper__7uPLE">
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Paint or Hunt" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/84d9f891ee7b7fb9.webp 160w, /site-assets/e16f20efdd3bab62.webp 240w, /site-assets/50558b699c2d6564.webp 320w, /site-assets/50558b699c2d6564.webp 328w, /site-assets/50558b699c2d6564.webp 492w, /site-assets/50558b699c2d6564.webp 656w, /site-assets/50558b699c2d6564.webp 1200w, /site-assets/50558b699c2d6564.webp 1920w, /site-assets/50558b699c2d6564.webp 2048w, /site-assets/50558b699c2d6564.webp 3840w" src="/site-assets/50558b699c2d6564.webp" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/pizza-tower">
                <div className="GameCardImage_wrapper__7uPLE">
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Pizza Tower" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/34f25a363b4eea55.webp 160w, /site-assets/767af9162bde1041.webp 240w, /site-assets/96584d04bb290129.webp 320w, /site-assets/96584d04bb290129.webp 328w, /site-assets/96584d04bb290129.webp 492w, /site-assets/96584d04bb290129.webp 656w, /site-assets/96584d04bb290129.webp 1200w, /site-assets/96584d04bb290129.webp 1920w, /site-assets/96584d04bb290129.webp 2048w, /site-assets/96584d04bb290129.webp 3840w" src="/site-assets/96584d04bb290129.webp" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/slope">
                <div className="GameCardImage_wrapper__7uPLE">
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Slope" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5c0c709c58ff0807.webp 160w, /site-assets/6b554fd92cec1345.webp 240w, /site-assets/1ec039368d4f5bfe.webp 320w, /site-assets/1ec039368d4f5bfe.webp 328w, /site-assets/1ec039368d4f5bfe.webp 492w, /site-assets/1ec039368d4f5bfe.webp 656w, /site-assets/1ec039368d4f5bfe.webp 1200w, /site-assets/1ec039368d4f5bfe.webp 1920w, /site-assets/1ec039368d4f5bfe.webp 2048w, /site-assets/1ec039368d4f5bfe.webp 3840w" src="/site-assets/1ec039368d4f5bfe.webp" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/race-survival-arena-king">
                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                  <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w, /site-assets/466900a18a1cbc94.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                  <img className="GameCardImage_img__K1EcA" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/6847cd9948aad594.webp 240w, /site-assets/a73c22a4ca3d083a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                  <img className="GameCardImage_img__K1EcA" src="/site-assets/5a2922ea540b0599.webp" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift Hunters" loading="lazy" decoding="async" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                  <img className="GameCardImage_img__K1EcA" src="/site-assets/462da33c7e45fac2.webp" srcSet="/site-assets/462da33c7e45fac2.webp 160w, /site-assets/12c63c60d5bcee13.webp 240w, /site-assets/bd99c25a41b0af9b.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Moto X3M Original" loading="lazy" decoding="async" />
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
            <div className="GameCard_container__UNh_d LikedGames_card__1Sr7v">
              <a className="GameCard_link__t5f9a" href="/game/obby-world-squid-escape">
                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                  <img className="GameCardImage_img__K1EcA" src="/site-assets/733debdec1e34678.webp" srcSet="/site-assets/733debdec1e34678.webp 160w, /site-assets/492ab884248f27e0.webp 240w, /site-assets/d4a158e44e7ae37d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Obby World: Squid Escape" loading="lazy" decoding="async" />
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
          </div>
        </div>
      </div>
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
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/history" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/history" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/history" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/history" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/history" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/history" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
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
                    <div style={{ display: "none" }} id="wgAdw05xypso" data-wgplayer="true" />
                  </div>
                </div>
              </div>
            </div>
            <div className="Controls_container__jCI56">
              <p className="Controls_titleBlock__d_IAj">Super Stacker</p>
              <div className="Controls_controls__P2fsw">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS LikeWIthCounter_likeLoading__a2m_C LikeWIthCounter_disabled__0WrxF" disabled>
                      <div className="LoadingSpinner_loadingSpinner__7NAIh">
                        <div />
                        <div />
                        <div />
                        <div />
                      </div>
                      <span>6</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK DislikeWithCounter_disabled__I5j8K DislikeWithCounter_dislikeLoading__wrpZD" disabled>
                      <div className="LoadingSpinner_loadingSpinner__7NAIh">
                        <div />
                        <div />
                        <div />
                        <div />
                      </div>
                      <span>0</span>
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
                  <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Moto X3M Original" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/462da33c7e45fac2.webp 160w, /site-assets/12c63c60d5bcee13.webp 240w, /site-assets/bd99c25a41b0af9b.webp 320w, /site-assets/bd99c25a41b0af9b.webp 328w, /site-assets/bd99c25a41b0af9b.webp 492w, /site-assets/bd99c25a41b0af9b.webp 656w, /site-assets/bd99c25a41b0af9b.webp 1200w, /site-assets/bd99c25a41b0af9b.webp 1920w, /site-assets/bd99c25a41b0af9b.webp 2048w, /site-assets/bd99c25a41b0af9b.webp 3840w" src="/site-assets/bd99c25a41b0af9b.webp" />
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
                  <a className="GameCard_link__t5f9a" href="/game/slope">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Slope" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5c0c709c58ff0807.webp 160w, /site-assets/6b554fd92cec1345.webp 240w, /site-assets/1ec039368d4f5bfe.webp 320w, /site-assets/1ec039368d4f5bfe.webp 328w, /site-assets/1ec039368d4f5bfe.webp 492w, /site-assets/1ec039368d4f5bfe.webp 656w, /site-assets/1ec039368d4f5bfe.webp 1200w, /site-assets/1ec039368d4f5bfe.webp 1920w, /site-assets/1ec039368d4f5bfe.webp 2048w, /site-assets/1ec039368d4f5bfe.webp 3840w" src="/site-assets/1ec039368d4f5bfe.webp" />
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
                  <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Drift Hunters" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w, /site-assets/4e995ef7e64f9d9e.webp 328w, /site-assets/4e995ef7e64f9d9e.webp 492w, /site-assets/4e995ef7e64f9d9e.webp 656w, /site-assets/4e995ef7e64f9d9e.webp 1200w, /site-assets/4e995ef7e64f9d9e.webp 1920w, /site-assets/4e995ef7e64f9d9e.webp 2048w, /site-assets/4e995ef7e64f9d9e.webp 3840w" src="/site-assets/4e995ef7e64f9d9e.webp" />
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
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/swing-monkey">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Swing Monkey" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/131b353ed1dbb454.webp 160w, /site-assets/083e71f18de8b224.webp 240w, /site-assets/92f0c3191edf4af1.webp 320w, /site-assets/92f0c3191edf4af1.webp 328w, /site-assets/92f0c3191edf4af1.webp 492w, /site-assets/92f0c3191edf4af1.webp 656w, /site-assets/92f0c3191edf4af1.webp 1200w, /site-assets/92f0c3191edf4af1.webp 1920w, /site-assets/92f0c3191edf4af1.webp 2048w, /site-assets/92f0c3191edf4af1.webp 3840w" src="/site-assets/92f0c3191edf4af1.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Swing Monkey</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Casual</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.8</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/roulette-hero">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Roulette Hero" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/240d270141c34a30.webp 160w, /site-assets/ece4b658620b91e5.webp 240w, /site-assets/e562d9d93287e178.webp 320w, /site-assets/e562d9d93287e178.webp 328w, /site-assets/e562d9d93287e178.webp 492w, /site-assets/e562d9d93287e178.webp 656w, /site-assets/e562d9d93287e178.webp 1200w, /site-assets/e562d9d93287e178.webp 1920w, /site-assets/e562d9d93287e178.webp 2048w, /site-assets/e562d9d93287e178.webp 3840w" src="/site-assets/e562d9d93287e178.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Roulette Hero</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Casual</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
              </div>
              <div className="SingleGame_advertisingUnderGameFrame__G9zYV" />
              <div className="SingleGame_gameList__bIsPu SingleGame_underGameBottom__cw0gm">
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/brutal-io">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/d8fd61e01d502662.webp" srcSet="/site-assets/d8fd61e01d502662.webp 160w, /site-assets/efcdfbaac61d8c47.webp 240w, /site-assets/a26d1d237483da6d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Brutal.io" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Brutal.io</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">.IO</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.5</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/sandspiel">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/db3752c719ea5c5c.webp" srcSet="/site-assets/db3752c719ea5c5c.webp 160w, /site-assets/0f435c1dca23e506.webp 240w, /site-assets/5369ca41d52bb01c.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Sandspiel" loading="lazy" decoding="async" />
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
                  <a className="GameCard_link__t5f9a" href="/game/turbo-dismounting">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/aba460378b47d383.webp" srcSet="/site-assets/aba460378b47d383.webp 160w, /site-assets/062cd389a3d11b42.webp 240w, /site-assets/1b36c70257fd7e3d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Turbo Dismounting" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Turbo Dismounting</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Casual</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/james-gun">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/bf45c457e764d6c4.webp" srcSet="/site-assets/bf45c457e764d6c4.webp 160w, /site-assets/e6fba03cdbef6f18.webp 240w, /site-assets/d2b92eed4cfb4faa.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="James Gun" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">James Gun</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Shooting</span>
                        <span className="GameCard_captionRating__QOWX9">★ 6.9</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/glowit-two-players">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/1e2303f2c2d0d2f3.webp" srcSet="/site-assets/1e2303f2c2d0d2f3.webp 160w, /site-assets/645d3af58ac1fe6e.webp 240w, /site-assets/aed4dbe31f836297.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Glowit - Two Players" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Glowit - Two Players</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Arcade</span>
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
            <div className="SingleGame_rightSidebarBigBanner__8oEEy" />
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
                <a className="GameCard_link__t5f9a" href="/game/trollface-quest-horror-3">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Trollface Quest: Horror 3" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/d82b219f8394e212.webp 160w, /site-assets/a1e1ff382a2156d9.webp 240w, /site-assets/e39d3d2299f8b47c.webp 320w, /site-assets/e39d3d2299f8b47c.webp 328w, /site-assets/e39d3d2299f8b47c.webp 492w, /site-assets/e39d3d2299f8b47c.webp 656w, /site-assets/e39d3d2299f8b47c.webp 1200w, /site-assets/e39d3d2299f8b47c.webp 1920w, /site-assets/e39d3d2299f8b47c.webp 2048w, /site-assets/e39d3d2299f8b47c.webp 3840w" src="/site-assets/e39d3d2299f8b47c.webp" />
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
            <a className="GameCard_link__t5f9a" href="/game/monopoly-online">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/5cc4515b324a6dec.webp" srcSet="/site-assets/5cc4515b324a6dec.webp 160w, /site-assets/f219cad2e097b98d.webp 240w, /site-assets/f04f6cc79933835d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Monopoly Online" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/8c7f2b16cb48f7f0.webp" srcSet="/site-assets/8c7f2b16cb48f7f0.webp 160w, /site-assets/b6cc595e356808bb.webp 240w, /site-assets/077261515bf67ec5.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hidden Object: My Hotel" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/1629e81734d64afb.webp" srcSet="/site-assets/1629e81734d64afb.webp 160w, /site-assets/7c8665b3fbc34181.webp 240w, /site-assets/102fa12270af1339.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Good Sort Master: Triple Match" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3c5437f5f56a3c09.webp" srcSet="/site-assets/3c5437f5f56a3c09.webp 160w, /site-assets/7b5a04835c205515.webp 240w, /site-assets/7d7593b14864a4fa.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Word Duel" loading="lazy" decoding="async" />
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
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/red-escape">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/7a42a0140dc41ff9.webp" srcSet="/site-assets/7a42a0140dc41ff9.webp 160w, /site-assets/21eefd172e233662.webp 240w, /site-assets/80bbb8fae63fab03.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Red Escape" loading="lazy" decoding="async" />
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
        </div>
        <div className="SingleGame_descriptionBlock__n_gYf">
          <div className="Description_container__DtbvL">
            <div className="Description_header__yjQhT">
              <div className="Description_headerCategoryWrap__ZBS5r">
                <div className="Description_categoryBlock__oDiTU">
                  <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">Puzzle</a>
                  <span>/</span>
                  <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Physics" data-text="Physics" href="/tags/physics" target="_self">Physics</a>
                </div>
              </div>
              <div className="Description_headerLikesWrap__0T7cu">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS LikeWIthCounter_likeLoading__a2m_C LikeWIthCounter_disabled__0WrxF" disabled>
                      <div className="LoadingSpinner_loadingSpinner__7NAIh">
                        <div />
                        <div />
                        <div />
                        <div />
                      </div>
                      <span>6</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK DislikeWithCounter_disabled__I5j8K DislikeWithCounter_dislikeLoading__wrpZD" disabled>
                      <div className="LoadingSpinner_loadingSpinner__7NAIh">
                        <div />
                        <div />
                        <div />
                        <div />
                      </div>
                      <span>0</span>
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
                  <span className="Description_label__KFclw">10</span>
                  <span className="Description_subLabel__TYkW7">6 votes</span>
                </div>
              </div>
            </div>
            <h1 className="Description_gameTitle__idxip">Super Stacker</h1>
            <div className="Description_categoryBlock__oDiTU Description_categoryBlockBelowTitle__r2JEL">
              <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">Puzzle</a>
              <span>/</span>
              <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Physics" data-text="Physics" href="/tags/physics" target="_self">Physics</a>
            </div>
            <div className="Description_textDescription__sQZF_ Description_collapsed__yB_gl">
              <p>Super Stacker is a fun interactive puzzle game that involves creating a stable structure by stacking objects on top of each other. There are numerous levels to the game, and with each stage, the complexity increases. The overall aim of this game is to create a tall and stable structure, without collapsing, which makes the game challenging and moreover would keep you on your toes. With effortless controls and eye-catching environment, the game is recommended for all age groups and ensures that you will have a blast playing!</p>
              <h2>How to play Super Stacker?</h2>
              <p>After watching the intro, you will be introduced to various levels that you must progress through. Starting at the beginning, you will be given a particular number of blocks where a certain structure needs to be built which are unique to each level. With each level, the game becomes more intense and interesting by introducing different shapes of objects and methods. The game requires you to have a ‘thinking and open head’ as you tackle harder layouts while progressing.</p>
              <p>Super Stacker works on both PC and Mobile devices, giving a smooth experience. The game gives out clear instructions on what the controls are, so you won’t have any trouble progressing. But remember, that if an object falls, you must restart the level. </p>
              <h2>What are the controls for Super Stacker?</h2>
              <ul>
                <li>When playing on a PC, drag the objects with your cursor using the mouse or touchpad and click to make it fall to your desired position</li>
                <li>When playing on a mobile device, simply touch and drag the objects and release your finger to drop to the desired position</li>
              </ul>
              <h2>Features</h2>
              <ul>
                <li>Suitable for any age category</li>
                <li>Vibrant atmosphere </li>
                <li>Soothing UI with a smooth gameplay</li>
              </ul>
            </div>
            <button className="Description_readMore__kXaxE" type="button" aria-expanded="false">Read more</button>
          </div>
          <div className="AboutGame_container__qsWTk">
            <div className="AboutGame_rightSidebarSmallBanner__TmMoZ" />
            <div className="AboutGame_infoContainer__aGl2T">
              <div className="AboutGame_infoItems___XtPG">
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Release date</p>
                  <p className="AboutGame_value__PMQmF">March 2023</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Developer</p>
                  <p className="AboutGame_value__PMQmF">FreeGames</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Platform</p>
                  <p className="AboutGame_value__PMQmF">All devices</p>
                </div>
              </div>
              <div className="AboutGame_tags__eiMS_">
                <p className="AboutGame_title__aexEa">Tags</p>
                <div className="AboutGame_tagsWrapper__Fx3Ce">
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/physics">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent", backgroundSize: "cover", backgroundPosition: "50% 50%", backgroundRepeat: "no-repeat", backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='none' style='filter: url(%23b);' href='data:image/svg+xml;base64,CiAgPHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiPgogICAgPGRlZnM+CiAgICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iZyI+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSIyMCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzk5OSIgb2Zmc2V0PSI1MCUiIC8+CiAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iI2FhYSIgb2Zmc2V0PSI3MCUiIC8+CiAgICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjYWFhIiAvPgogICAgPHJlY3QgaWQ9InIiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiIC8+CiAgPC9zdmc+'/%3E%3C/svg%3E\")" } as CSSProperties} alt="Game image for Physics" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/b01270c50b559b22.webp 1x" src="/site-assets/b01270c50b559b22.webp" />
                    <p className="TagCard_name__rklaa">Physics</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <section className="RelatedGames_container__Aijbd" aria-labelledby="related-games-heading">
            <h2 className="RelatedGames_title__qxhj_" id="related-games-heading">Games like Super Stacker</h2>
            <p className="RelatedGames_intro__TTST3">More Physics and Puzzle games to play next, straight in the browser.</p>
            <ul className="RelatedGames_list__fAhHK">
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/moto-x3m-original">Moto X3M Original</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/slope">Slope</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/drift-hunters">Drift Hunters</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/swing-monkey">Swing Monkey</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.8/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/roulette-hero">Roulette Hero</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/brutal-io">Brutal.io</a>
                <span className="RelatedGames_meta__f5r2S">.IO · 8.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/sandspiel">Sandspiel</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/turbo-dismounting">Turbo Dismounting</a>
                <span className="RelatedGames_meta__f5r2S">Casual · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/james-gun">James Gun</a>
                <span className="RelatedGames_meta__f5r2S">Shooting · 6.9/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/glowit-two-players">Glowit - Two Players</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 7.2/10</span>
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
                <a className="RelatedGames_link___9Iis" href="/game/trollface-quest-horror-3">Trollface Quest: Horror 3</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 8.4/10</span>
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
            <a className="GameCard_link__t5f9a" href="/game/mahjong-shanghai-dynasty">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/18022f85f98a7a97.webp" srcSet="/site-assets/18022f85f98a7a97.webp 160w, /site-assets/7d2b8cef9f9e4596.webp 240w, /site-assets/97d7832dd2814c51.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mahjong Shanghai Dynasty" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/bedd2665a0e9af9e.webp" srcSet="/site-assets/bedd2665a0e9af9e.webp 160w, /site-assets/f94333fd94983fda.webp 240w, /site-assets/e254259e6a94874b.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="TrollFace Quest: USA" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e66fea08ce9ba4ba.webp" srcSet="/site-assets/e66fea08ce9ba4ba.webp 160w, /site-assets/f2c0348c2d5c8cc4.webp 240w, /site-assets/f431b380861747bc.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mahjong Dark Dimensions" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0c69e080129e2955.webp" srcSet="/site-assets/0c69e080129e2955.webp 160w, /site-assets/c8218702db717454.webp 240w, /site-assets/bb39aaf3a9d1f692.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mathler" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d3d9a38f414093ce.webp" srcSet="/site-assets/d3d9a38f414093ce.webp 160w, /site-assets/5dce5dbcdb42bd92.webp 240w, /site-assets/e9e1793688f6ecdd.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pool Party" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d842fd43de7d4d19.webp" srcSet="/site-assets/d842fd43de7d4d19.webp 160w, /site-assets/2264c7d8bfd22ed9.webp 240w, /site-assets/1eaeda5ec048778a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Air Traffic Control" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3fa9ba90f0311024.webp" srcSet="/site-assets/3fa9ba90f0311024.webp 160w, /site-assets/b0bab2667cbfce8b.webp 240w, /site-assets/feb91b150b2edfcf.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Scopa" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3319cca899b752f4.webp" srcSet="/site-assets/3319cca899b752f4.webp 160w, /site-assets/d6347c5a6e25bf6d.webp 240w, /site-assets/6a87cfcdbd13a7c3.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Vega Mix 2: Adventure" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/558093071f67bb74.webp" srcSet="/site-assets/558093071f67bb74.webp 160w, /site-assets/ea592f7c200ed2f5.webp 240w, /site-assets/f2b6b9660ff2f8a8.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fruit Flip" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/8a5f5702f0ef7565.webp" srcSet="/site-assets/8a5f5702f0ef7565.webp 160w, /site-assets/8f7bfbc04aba38ac.webp 240w, /site-assets/584b8341d2d0a2ee.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="2048 in Flasks" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/3f43413139f73e16.webp" srcSet="/site-assets/3f43413139f73e16.webp 160w, /site-assets/e2d647de9b9cab0b.webp 240w, /site-assets/4dcd10f82d376865.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Spellie" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d71235537b877bad.webp" srcSet="/site-assets/d71235537b877bad.webp 160w, /site-assets/6f50edad72b9f11e.webp 240w, /site-assets/83f96085aaf7bdd3.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hexa Master 3D: Sort Puzzle" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/fae794da54698c30.webp" srcSet="/site-assets/fae794da54698c30.webp 160w, /site-assets/155744fb48eb26e3.webp 240w, /site-assets/1485f220be3f06bd.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Bubble Sorting" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/eb752edccf1e7bf6.webp" srcSet="/site-assets/eb752edccf1e7bf6.webp 160w, /site-assets/49e5260ab5e6e8e7.webp 240w, /site-assets/6a4ebc66dd984cba.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Get a Screw: Puzzle!" loading="lazy" decoding="async" />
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
                <img className="GameCardImage_img__K1EcA" src="/site-assets/66d769cbb1285bd5.webp" srcSet="/site-assets/66d769cbb1285bd5.webp 160w, /site-assets/62139fb37f22d0f4.webp 240w, /site-assets/1154003064d96f76.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Yeezle" loading="lazy" decoding="async" />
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
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/battleship-war-multiplayer">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e24b400d56cd3c0c.webp" srcSet="/site-assets/e24b400d56cd3c0c.webp 160w, /site-assets/15509b4d55a89399.webp 240w, /site-assets/7baa0804234b03db.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Battleship War Multiplayer" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Battleship War Multiplayer</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w, /site-assets/466900a18a1cbc94.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/6847cd9948aad594.webp 240w, /site-assets/a73c22a4ca3d083a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/5a2922ea540b0599.webp" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift Hunters" loading="lazy" decoding="async" />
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/e0271dbdd1934a37.webp" srcSet="/site-assets/e0271dbdd1934a37.webp 328w, /site-assets/c724bc65cddf6b1d.webp 492w, /site-assets/e9f0de6adee521ba.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Moto X3M Original" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/733debdec1e34678.webp" srcSet="/site-assets/733debdec1e34678.webp 160w, /site-assets/492ab884248f27e0.webp 240w, /site-assets/d4a158e44e7ae37d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Obby World: Squid Escape" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/90dcd3db80695c06.webp" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/ddc58eecdde0ca79.webp 240w, /site-assets/6b9b1882cd6674a2.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/323be2eb83d31573.webp" srcSet="/site-assets/323be2eb83d31573.webp 160w, /site-assets/8c7dcf3d0979567e.webp 240w, /site-assets/bc25d77cc8b77312.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's 2" loading="lazy" decoding="async" />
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/8738ccad54ddb001.webp" srcSet="/site-assets/8738ccad54ddb001.webp 328w, /site-assets/bde6305f51f8b00b.webp 492w, /site-assets/c14a2122baed4409.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Basket Random" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/1badeff19a0fea8e.webp" srcSet="/site-assets/1badeff19a0fea8e.webp 160w, /site-assets/37d330c58691370c.webp 240w, /site-assets/f9002f05a3d55581.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Run 3" loading="lazy" decoding="async" />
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
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/game/super-stacker" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/game/super-stacker" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/game/super-stacker" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/game/super-stacker" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/game/super-stacker" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/game/super-stacker" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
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
            <a className="GameCard_link__t5f9a" href="/game/police-drift-stunt">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt={"Police Drift & Stunt"} loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/3fb095a5cf63834d.webp 160w, /site-assets/a9ecc7e27c503a51.webp 240w, /site-assets/9a3885f7242cffc3.webp 320w, /site-assets/9a3885f7242cffc3.webp 328w, /site-assets/9a3885f7242cffc3.webp 492w, /site-assets/9a3885f7242cffc3.webp 656w, /site-assets/9a3885f7242cffc3.webp 1200w, /site-assets/9a3885f7242cffc3.webp 1920w, /site-assets/9a3885f7242cffc3.webp 2048w, /site-assets/9a3885f7242cffc3.webp 3840w" src="/site-assets/9a3885f7242cffc3.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Police Drift &amp; Stunt</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/mx-offroad-mountain-bike">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="MX Offroad Mountain Bike" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6db7326d53ca636d.webp 160w, /site-assets/a8deb12736fd58a0.webp 240w, /site-assets/43df86e911dfa8e4.webp 320w, /site-assets/43df86e911dfa8e4.webp 328w, /site-assets/43df86e911dfa8e4.webp 492w, /site-assets/43df86e911dfa8e4.webp 656w, /site-assets/43df86e911dfa8e4.webp 1200w, /site-assets/43df86e911dfa8e4.webp 1920w, /site-assets/43df86e911dfa8e4.webp 2048w, /site-assets/43df86e911dfa8e4.webp 3840w" src="/site-assets/43df86e911dfa8e4.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">MX Offroad Mountain Bike</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/parking-fury-3">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Parking Fury 3" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/0727b7605d273dd9.webp 160w, /site-assets/3c7d1fd8ff6bf30d.webp 240w, /site-assets/a0963389a28192d4.webp 320w, /site-assets/a0963389a28192d4.webp 328w, /site-assets/a0963389a28192d4.webp 492w, /site-assets/a0963389a28192d4.webp 656w, /site-assets/a0963389a28192d4.webp 1200w, /site-assets/a0963389a28192d4.webp 1920w, /site-assets/a0963389a28192d4.webp 2048w, /site-assets/a0963389a28192d4.webp 3840w" src="/site-assets/a0963389a28192d4.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Parking Fury 3</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/gun-racing">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Gun Racing" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6eaac6d1a50bca81.webp 160w, /site-assets/f5d18e522289938e.webp 240w, /site-assets/1d75e22f998dc00e.webp 320w, /site-assets/1d75e22f998dc00e.webp 328w, /site-assets/1d75e22f998dc00e.webp 492w, /site-assets/1d75e22f998dc00e.webp 656w, /site-assets/1d75e22f998dc00e.webp 1200w, /site-assets/1d75e22f998dc00e.webp 1920w, /site-assets/1d75e22f998dc00e.webp 2048w, /site-assets/1d75e22f998dc00e.webp 3840w" src="/site-assets/1d75e22f998dc00e.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Gun Racing</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/boat-simulator">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Boat Simulator" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/0e722f02114309cb.webp 160w, /site-assets/c34f94f1d97b7ae4.webp 240w, /site-assets/d0c24c7522f9d5a7.webp 320w, /site-assets/d0c24c7522f9d5a7.webp 328w, /site-assets/d0c24c7522f9d5a7.webp 492w, /site-assets/d0c24c7522f9d5a7.webp 656w, /site-assets/d0c24c7522f9d5a7.webp 1200w, /site-assets/d0c24c7522f9d5a7.webp 1920w, /site-assets/d0c24c7522f9d5a7.webp 2048w, /site-assets/d0c24c7522f9d5a7.webp 3840w" src="/site-assets/d0c24c7522f9d5a7.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Boat Simulator</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/offroad-island">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Offroad Island" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ff76f47d4be4fdb1.webp 160w, /site-assets/33d5a5ca7d2ffa79.webp 240w, /site-assets/d5dd280766abd2b4.webp 320w, /site-assets/d5dd280766abd2b4.webp 328w, /site-assets/d5dd280766abd2b4.webp 492w, /site-assets/d5dd280766abd2b4.webp 656w, /site-assets/d5dd280766abd2b4.webp 1200w, /site-assets/d5dd280766abd2b4.webp 1920w, /site-assets/d5dd280766abd2b4.webp 2048w, /site-assets/d5dd280766abd2b4.webp 3840w" src="/site-assets/d5dd280766abd2b4.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Offroad Island</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/drag-racing-club">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Drag Racing Club" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/8525ec0e7712cdbd.webp 160w, /site-assets/e446385c0f6aec01.webp 240w, /site-assets/2335557dd48d3cc6.webp 320w, /site-assets/2335557dd48d3cc6.webp 328w, /site-assets/2335557dd48d3cc6.webp 492w, /site-assets/2335557dd48d3cc6.webp 656w, /site-assets/2335557dd48d3cc6.webp 1200w, /site-assets/2335557dd48d3cc6.webp 1920w, /site-assets/2335557dd48d3cc6.webp 2048w, /site-assets/2335557dd48d3cc6.webp 3840w" src="/site-assets/2335557dd48d3cc6.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Drag Racing Club</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.3</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/2-player-police-racing">
              <div className="GameCardImage_wrapper__7uPLE">
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="2 Player Police Racing" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/8d19050b8856b181.webp 160w, /site-assets/9761935e520fbcd9.webp 320w, /site-assets/9761935e520fbcd9.webp 328w, /site-assets/9761935e520fbcd9.webp 492w, /site-assets/9761935e520fbcd9.webp 656w, /site-assets/9761935e520fbcd9.webp 1200w, /site-assets/9761935e520fbcd9.webp 1920w, /site-assets/9761935e520fbcd9.webp 2048w, /site-assets/9761935e520fbcd9.webp 3840w" src="/site-assets/9761935e520fbcd9.webp" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">2 Player Police Racing</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.0</span>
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
              <p className="Controls_titleBlock__d_IAj">Extreme Car Driving Simulator</p>
              <div className="Controls_controls__P2fsw">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>144</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>29</span>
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
                <a className="GameCard_link__t5f9a" href="/game/race-survival-arena-king">
                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w, /site-assets/466900a18a1cbc94.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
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
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_underGameLeftCard__ElLkr">
                <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                    <img className="GameCardImage_img__K1EcA" src="/site-assets/5a2922ea540b0599.webp" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift Hunters" loading="lazy" decoding="async" />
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
            <div className="SingleGame_underGameWithAd__CECbn">
              <div className="SingleGame_underGameTop__Doryp SingleGame_gameList__bIsPu">
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Moto X3M Original" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/462da33c7e45fac2.webp 160w, /site-assets/12c63c60d5bcee13.webp 240w, /site-assets/bd99c25a41b0af9b.webp 320w, /site-assets/bd99c25a41b0af9b.webp 328w, /site-assets/bd99c25a41b0af9b.webp 492w, /site-assets/bd99c25a41b0af9b.webp 656w, /site-assets/bd99c25a41b0af9b.webp 1200w, /site-assets/bd99c25a41b0af9b.webp 1920w, /site-assets/bd99c25a41b0af9b.webp 2048w, /site-assets/bd99c25a41b0af9b.webp 3840w" src="/site-assets/bd99c25a41b0af9b.webp" />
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
                  <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Traffic Jam 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/6847cd9948aad594.webp 240w, /site-assets/a73c22a4ca3d083a.webp 320w, /site-assets/a73c22a4ca3d083a.webp 328w, /site-assets/a73c22a4ca3d083a.webp 492w, /site-assets/a73c22a4ca3d083a.webp 656w, /site-assets/a73c22a4ca3d083a.webp 1200w, /site-assets/a73c22a4ca3d083a.webp 1920w, /site-assets/a73c22a4ca3d083a.webp 2048w, /site-assets/a73c22a4ca3d083a.webp 3840w" src="/site-assets/a73c22a4ca3d083a.webp" />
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
                  <a className="GameCard_link__t5f9a" href="/game/slope">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Slope" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5c0c709c58ff0807.webp 160w, /site-assets/6b554fd92cec1345.webp 240w, /site-assets/1ec039368d4f5bfe.webp 320w, /site-assets/1ec039368d4f5bfe.webp 328w, /site-assets/1ec039368d4f5bfe.webp 492w, /site-assets/1ec039368d4f5bfe.webp 656w, /site-assets/1ec039368d4f5bfe.webp 1200w, /site-assets/1ec039368d4f5bfe.webp 1920w, /site-assets/1ec039368d4f5bfe.webp 2048w, /site-assets/1ec039368d4f5bfe.webp 3840w" src="/site-assets/1ec039368d4f5bfe.webp" />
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
                  <a className="GameCard_link__t5f9a" href="/game/racing-in-city">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Racing in City" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/69908c1e685ce020.webp 320w, /site-assets/69908c1e685ce020.webp 328w, /site-assets/69908c1e685ce020.webp 492w, /site-assets/69908c1e685ce020.webp 656w, /site-assets/69908c1e685ce020.webp 1200w, /site-assets/69908c1e685ce020.webp 1920w, /site-assets/69908c1e685ce020.webp 2048w, /site-assets/69908c1e685ce020.webp 3840w" src="/site-assets/69908c1e685ce020.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Racing in City</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/realdrive">
                    <div className="GameCardImage_wrapper__7uPLE">
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="RealDrive" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/d4781ed683080434.webp 320w, /site-assets/d4781ed683080434.webp 328w, /site-assets/d4781ed683080434.webp 492w, /site-assets/d4781ed683080434.webp 656w, /site-assets/d4781ed683080434.webp 1200w, /site-assets/d4781ed683080434.webp 1920w, /site-assets/d4781ed683080434.webp 2048w, /site-assets/d4781ed683080434.webp 3840w" src="/site-assets/d4781ed683080434.webp" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">RealDrive</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.1</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
              </div>
              <div className="SingleGame_advertisingUnderGameFrame__G9zYV" />
              <div className="SingleGame_gameList__bIsPu SingleGame_underGameBottom__cw0gm">
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/top-speed-racing-3d">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/871456e492c10dc1.webp" srcSet="/site-assets/871456e492c10dc1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Top Speed Racing 3D" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Top Speed Racing 3D</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 9.8</span>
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
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/escape-road-winter">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/70773967ef62731e.webp" srcSet="/site-assets/70773967ef62731e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Escape Road Winter" loading="lazy" decoding="async" />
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
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/wheely-2">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/3a870da9120ab927.webp" srcSet="/site-assets/3a870da9120ab927.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wheely 2" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Wheely 2</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Adventure</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.0</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/car-eats-car-volcanic-adventure">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/0c03c2eb27c05a5d.webp" srcSet="/site-assets/0c03c2eb27c05a5d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Car Eats Car: Volcanic Adventure" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Car Eats Car: Volcanic Adventure</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Driving</span>
                        <span className="GameCard_captionRating__QOWX9">★ 8.1</span>
                      </span>
                    </span>
                  </a>
                  <div className="GameCard_labelWr__OUn_u" />
                </div>
                <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                  <a className="GameCard_link__t5f9a" href="/game/construction-set-3d-builder">
                    <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/aebbaa2131253fe5.webp" srcSet="/site-assets/aebbaa2131253fe5.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Construction Set - 3D Builder" loading="lazy" decoding="async" />
                    </div>
                    <span className="GameCard_caption__INET4" aria-hidden="true">
                      <span className="GameCard_captionTitle___nJvZ">Construction Set - 3D Builder</span>
                      <span className="GameCard_captionMeta__l2xyE">
                        <span className="GameCard_captionChip__ZChBh">Puzzle</span>
                        <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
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
            <div className="SingleGame_rightSidebarBigBanner__8oEEy" />
            <div className="SingleGame_underBigAds__QLoIY">
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/traffic-road">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Traffic Road" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/e1f81b317c963a45.webp 320w, /site-assets/e1f81b317c963a45.webp 328w, /site-assets/e1f81b317c963a45.webp 492w, /site-assets/e1f81b317c963a45.webp 656w, /site-assets/e1f81b317c963a45.webp 1200w, /site-assets/e1f81b317c963a45.webp 1920w, /site-assets/e1f81b317c963a45.webp 2048w, /site-assets/e1f81b317c963a45.webp 3840w" src="/site-assets/e1f81b317c963a45.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Traffic Road</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Driving</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/bmg-ragdoll-car-race">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="BMG: Ragdoll Car Race" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/4856ef45cd28ff32.webp 320w, /site-assets/4856ef45cd28ff32.webp 328w, /site-assets/4856ef45cd28ff32.webp 492w, /site-assets/4856ef45cd28ff32.webp 656w, /site-assets/4856ef45cd28ff32.webp 1200w, /site-assets/4856ef45cd28ff32.webp 1920w, /site-assets/4856ef45cd28ff32.webp 2048w, /site-assets/4856ef45cd28ff32.webp 3840w" src="/site-assets/4856ef45cd28ff32.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">BMG: Ragdoll Car Race</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Driving</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/escape-road-city-2">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Escape Road City 2" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/2f58a6dce4f0385f.webp 320w, /site-assets/2f58a6dce4f0385f.webp 328w, /site-assets/2f58a6dce4f0385f.webp 492w, /site-assets/2f58a6dce4f0385f.webp 656w, /site-assets/2f58a6dce4f0385f.webp 1200w, /site-assets/2f58a6dce4f0385f.webp 1920w, /site-assets/2f58a6dce4f0385f.webp 2048w, /site-assets/2f58a6dce4f0385f.webp 3840w" src="/site-assets/2f58a6dce4f0385f.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Escape Road City 2</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Driving</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                    </span>
                  </span>
                </a>
                <div className="GameCard_labelWr__OUn_u" />
              </div>
              <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
                <a className="GameCard_link__t5f9a" href="/game/kart-bros">
                  <div className="GameCardImage_wrapper__7uPLE">
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Kart Bros" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/c06186cbbfd40f9b.webp 320w, /site-assets/c06186cbbfd40f9b.webp 328w, /site-assets/c06186cbbfd40f9b.webp 492w, /site-assets/c06186cbbfd40f9b.webp 656w, /site-assets/c06186cbbfd40f9b.webp 1200w, /site-assets/c06186cbbfd40f9b.webp 1920w, /site-assets/c06186cbbfd40f9b.webp 2048w, /site-assets/c06186cbbfd40f9b.webp 3840w" src="/site-assets/c06186cbbfd40f9b.webp" />
                  </div>
                  <span className="GameCard_caption__INET4" aria-hidden="true">
                    <span className="GameCard_captionTitle___nJvZ">Kart Bros</span>
                    <span className="GameCard_captionMeta__l2xyE">
                      <span className="GameCard_captionChip__ZChBh">Driving</span>
                      <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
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
            <a className="GameCard_link__t5f9a" href="/game/atv-ultimate-offroad">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/50612b22d19650a6.webp" srcSet="/site-assets/50612b22d19650a6.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="ATV Ultimate Offroad" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">ATV Ultimate Offroad</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/truck-driver-snowy-roads">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/51a41a2af796e853.webp" srcSet="/site-assets/51a41a2af796e853.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Truck Driver: Snowy Roads" loading="lazy" decoding="async" />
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
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/raccoon-retail">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/54ae36f71c8bfe0f.webp" srcSet="/site-assets/54ae36f71c8bfe0f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Raccoon Retail" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Raccoon Retail</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/4x4-offroader">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/ab46d657c9a2fcc3.webp" srcSet="/site-assets/ab46d657c9a2fcc3.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="4x4 Offroader" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">4x4 Offroader</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.2</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/road-madness">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/86c8ee130be915fb.webp" srcSet="/site-assets/86c8ee130be915fb.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Road Madness" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Road Madness</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/fury-bike-rider">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/72c5f741eb022864.webp" srcSet="/site-assets/72c5f741eb022864.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fury Bike Rider" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Fury Bike Rider</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/jet-boat-racing">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/be3425cdf92a7d36.webp" srcSet="/site-assets/be3425cdf92a7d36.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Jet Boat Racing" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Jet Boat Racing</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC SingleGame_leftFromDescriptionCard__h6JM5">
            <a className="GameCard_link__t5f9a" href="/game/police-chase-drifter">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/733cdbd4037b400f.webp" srcSet="/site-assets/733cdbd4037b400f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Police Chase Drifter" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Police Chase Drifter</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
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
                  <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Driving" data-text="Driving" href="/categories/driving" target="_self">Driving</a>
                  <span>/</span>
                  <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Racing" data-text="Racing" href="/tags/racing" target="_self">Racing</a>
                </div>
              </div>
              <div className="Description_headerLikesWrap__0T7cu">
                <div className="LikesAndDislikes_preferencesBlock__wJKKn">
                  <div className="Tooltip_container__18efG">
                    <button className="LikeWIthCounter_like__jwndS">
                      <div className="LikeWIthCounter_likeButton__A1C9p" />
                      <span>144</span>
                    </button>
                    <div className="Tooltip_title__cr5Y3 Tooltip_top__do_Vy">
                      <span>Like</span>
                    </div>
                  </div>
                  <div className="Tooltip_container__18efG">
                    <button className="DislikeWithCounter_dislike__kXsLK">
                      <div className="DislikeWithCounter_dislikeButton__iXfgi" />
                      <span>29</span>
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
                  <span className="Description_label__KFclw">8.3</span>
                  <span className="Description_subLabel__TYkW7">173 votes</span>
                </div>
              </div>
            </div>
            <h1 className="Description_gameTitle__idxip">Extreme Car Driving Simulator</h1>
            <div className="Description_categoryBlock__oDiTU Description_categoryBlockBelowTitle__r2JEL">
              <a className="NavLink_link__TbASG Description_tagCategory__KH1dO" aria-label="Driving" data-text="Driving" href="/categories/driving" target="_self">Driving</a>
              <span>/</span>
              <a className="NavLink_link__TbASG Description_tagLink__scZq3" aria-label="Racing" data-text="Racing" href="/tags/racing" target="_self">Racing</a>
            </div>
            <div className="Description_textDescription__sQZF_ Description_collapsed__yB_gl">
              <p>The name of the game — Extreme Car Driving Simulator says it all. With it you can plunge into the wonderful world of driving without leaving your own apartment. Just make yourself comfortable and go for it! Here you can drive racing cars and feel like a real professional. The game's mechanics are designed to give you a realistic experience, corresponding to extreme car racing. Extreme Car Driving Simulator has a huge roster that will allow you to try out the capabilities of each car. Can you become a great racer? Try it and find out!</p>
              <h2>How to play Extreme Car Driving Simulator</h2>
              <p>So, initially, you get to the so-called garage where you can choose a car for the race. Be careful and study the specs and capabilities of the selected car. The next thing to do is to choose a track for the race. Once this is done, you go to the start. Remember that your race, as well as the car, involves an extreme way of driving. Don't be afraid of anything; break the rules and get off the track because that's what Extreme Car Driving Simulator is all about! If you want to take a break from the crazy distances, you can choose a mode where your main task will be to guard and accompany a high-ranking person. You will be rewarded for each completed task. Use it to buy a new car or improve the one you are currently running. Good luck, and may the strongest win!</p>
              <h3>Features:</h3>
              <ul>
                <li>Can be played in your browser.</li>
                <li>The game's awesome dynamics and mechanics will impress racing fans.</li>
                <li>It is possible to choose distances to pass.</li>
              </ul>
            </div>
            <button className="Description_readMore__kXaxE" type="button" aria-expanded="false">Read more</button>
          </div>
          <div className="AboutGame_container__qsWTk">
            <div className="AboutGame_rightSidebarSmallBanner__TmMoZ" />
            <div className="AboutGame_infoContainer__aGl2T">
              <div className="AboutGame_infoItems___XtPG">
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Release date</p>
                  <p className="AboutGame_value__PMQmF">March 2023</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Developer</p>
                  <p className="AboutGame_value__PMQmF">GameMonetize</p>
                </div>
                <div className="AboutGame_item__g3wqH">
                  <p className="AboutGame_title__aexEa">Platform</p>
                  <p className="AboutGame_value__PMQmF">All devices</p>
                </div>
              </div>
              <div className="AboutGame_tags__eiMS_">
                <p className="AboutGame_title__aexEa">Tags</p>
                <div className="AboutGame_tagsWrapper__Fx3Ce">
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/racing">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Racing" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/f03e04150d242028-c2ab99b9639bb94aa3ddad7b8ed046c0.png 1x" src="/site-assets/f03e04150d242028-c2ab99b9639bb94aa3ddad7b8ed046c0.png" />
                    <p className="TagCard_name__rklaa">Racing</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/simulation">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Simulation" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/53cf3b76d75f47b0-a792d07444678a8c4586c632c0b15cfb.png 1x" src="/site-assets/53cf3b76d75f47b0-a792d07444678a8c4586c632c0b15cfb.png" />
                    <p className="TagCard_name__rklaa">Simulation</p>
                  </a>
                  <a className="TagCard_container__OYDiG" draggable="false" href="/tags/car">
                    <img className="TagCard_image__XVCvD" style={{ color: "transparent" }} alt="Game image for Car" loading="lazy" width="40" height="40" decoding="async" srcSet="/site-assets/61ab7829f4f88b4b-ede0323e25d140e313891f52337fe998.png 1x" src="/site-assets/61ab7829f4f88b4b-ede0323e25d140e313891f52337fe998.png" />
                    <p className="TagCard_name__rklaa">Car</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <section className="RelatedGames_container__Aijbd" aria-labelledby="related-games-heading">
            <h2 className="RelatedGames_title__qxhj_" id="related-games-heading">Games like Extreme Car Driving Simulator</h2>
            <p className="RelatedGames_intro__TTST3">More Racing and Driving games to play next, straight in the browser.</p>
            <ul className="RelatedGames_list__fAhHK">
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/moto-x3m-original">Moto X3M Original</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/traffic-jam-3d">Traffic Jam 3D</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/slope">Slope</a>
                <span className="RelatedGames_meta__f5r2S">Arcade · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/racing-in-city">Racing in City</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 8.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/realdrive">RealDrive</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 8.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/top-speed-racing-3d">Top Speed Racing 3D</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.8/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/escape-road-winter">Escape Road Winter</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.2/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/wheely-2">Wheely 2</a>
                <span className="RelatedGames_meta__f5r2S">Adventure · 8.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/car-eats-car-volcanic-adventure">Car Eats Car: Volcanic Adventure</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 8.1/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/construction-set-3d-builder">Construction Set - 3D Builder</a>
                <span className="RelatedGames_meta__f5r2S">Puzzle · 10.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/race-survival-arena-king">Race Survival: Arena King</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/drift-hunters">Drift Hunters</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/traffic-road">Traffic Road</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/bmg-ragdoll-car-race">BMG: Ragdoll Car Race</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/escape-road-city-2">Escape Road City 2</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.7/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/kart-bros">Kart Bros</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/police-drift-stunt">Police Drift &amp; Stunt</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.5/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/mx-offroad-mountain-bike">MX Offroad Mountain Bike</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.0/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/parking-fury-3">Parking Fury 3</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/gun-racing">Gun Racing</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.4/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/boat-simulator">Boat Simulator</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.6/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/offroad-island">Offroad Island</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/drag-racing-club">Drag Racing Club</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 9.3/10</span>
              </li>
              <li className="RelatedGames_item__YbSPy">
                <a className="RelatedGames_link___9Iis" href="/game/2-player-police-racing">2 Player Police Racing</a>
                <span className="RelatedGames_meta__f5r2S">Driving · 8.0/10</span>
              </li>
            </ul>
          </section>
        </div>
        <div className="SingleGame_rightFromDescriptionGames__3zlB2">
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/crazy-traffic-control">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e4a5db66970aaf88.webp" srcSet="/site-assets/e4a5db66970aaf88.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Crazy Traffic Control" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Crazy Traffic Control</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/bike-mania">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/c5edea4ddac4cfcb.webp" srcSet="/site-assets/c5edea4ddac4cfcb.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Bike Mania" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Bike Mania</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 7.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/grand-vegas-simulator">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/89835608e75f9484.webp" srcSet="/site-assets/89835608e75f9484.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Grand Vegas Simulator" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Grand Vegas Simulator</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/moto-maniac-3">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/d0316e400c126903.webp" srcSet="/site-assets/d0316e400c126903.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Moto Maniac 3" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Moto Maniac 3</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.8</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/tricks">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/2441d983e8e866a1.webp" srcSet="/site-assets/2441d983e8e866a1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Tricks" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Tricks</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 6.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/driver-club-highway-racing">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e074f88cb536c02d.webp" srcSet="/site-assets/e074f88cb536c02d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Driver Club: Highway Racing" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Driver Club: Highway Racing</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/drift-no-limit">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/0ceb63606c8baf43.webp" srcSet="/site-assets/0ceb63606c8baf43.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift No Limit" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Drift No Limit</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.1</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/parking-fury-3d-beach-city">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/9e66aea4f76eebc7.webp" srcSet="/site-assets/9e66aea4f76eebc7.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Parking Fury 3D: Beach City" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Parking Fury 3D: Beach City</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/rocket-soccer-derby">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/539558f60263fe24.webp" srcSet="/site-assets/539558f60263fe24.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Rocket Soccer Derby" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Rocket Soccer Derby</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.7</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/snowcross-stunts-x3m">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/611bfa140cbc2480.webp" srcSet="/site-assets/611bfa140cbc2480.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snowcross Stunts X3M" loading="lazy" decoding="async" />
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
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/offroad-climb-4x4">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/edb97b9f3da1a730.webp" srcSet="/site-assets/edb97b9f3da1a730.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Offroad Climb 4x4" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Offroad Climb 4x4</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/motocross-3d">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/6967959c8647f4d7.webp" srcSet="/site-assets/6967959c8647f4d7.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Motocross 3D" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Motocross 3D</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u">
              <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb">
                <span>New</span>
                <img className="GameLabel_badge___4_4M" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
              </div>
            </div>
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/online-car-destruction-simulator-3d">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/e581b2c36a70f590.webp" srcSet="/site-assets/e581b2c36a70f590.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Online Car Destruction Simulator 3D" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Online Car Destruction Simulator 3D</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 10.0</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/steve-alex-drive">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/9ba6eae8856a1f7a.webp" srcSet="/site-assets/9ba6eae8856a1f7a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Steve Alex Drive" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Steve Alex Drive</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.4</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/hydro-racing-3d">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/ace21823123ef350.webp" srcSet="/site-assets/ace21823123ef350.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hydro Racing 3D" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Hydro Racing 3D</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 8.6</span>
                </span>
              </span>
            </a>
            <div className="GameCard_labelWr__OUn_u" />
          </div>
          <div className="GameCard_container__UNh_d GamesChunk_gameCard__m_sJC">
            <a className="GameCard_link__t5f9a" href="/game/motor-tour">
              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ">
                <img className="GameCardImage_img__K1EcA" src="/site-assets/cb214fcef572e5ec.webp" srcSet="/site-assets/cb214fcef572e5ec.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Motor Tour" loading="lazy" decoding="async" />
              </div>
              <span className="GameCard_caption__INET4" aria-hidden="true">
                <span className="GameCard_captionTitle___nJvZ">Motor Tour</span>
                <span className="GameCard_captionMeta__l2xyE">
                  <span className="GameCard_captionChip__ZChBh">Driving</span>
                  <span className="GameCard_captionRating__QOWX9">★ 9.5</span>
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w, /site-assets/466900a18a1cbc94.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/6847cd9948aad594.webp 240w, /site-assets/a73c22a4ca3d083a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/5a2922ea540b0599.webp" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift Hunters" loading="lazy" decoding="async" />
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/e0271dbdd1934a37.webp" srcSet="/site-assets/e0271dbdd1934a37.webp 328w, /site-assets/c724bc65cddf6b1d.webp 492w, /site-assets/e9f0de6adee521ba.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Moto X3M Original" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/733debdec1e34678.webp" srcSet="/site-assets/733debdec1e34678.webp 160w, /site-assets/492ab884248f27e0.webp 240w, /site-assets/d4a158e44e7ae37d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Obby World: Squid Escape" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/90dcd3db80695c06.webp" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/ddc58eecdde0ca79.webp 240w, /site-assets/6b9b1882cd6674a2.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/323be2eb83d31573.webp" srcSet="/site-assets/323be2eb83d31573.webp 160w, /site-assets/8c7dcf3d0979567e.webp 240w, /site-assets/bc25d77cc8b77312.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's 2" loading="lazy" decoding="async" />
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
                      <img className="GameCardImage_img__K1EcA" src="/site-assets/8738ccad54ddb001.webp" srcSet="/site-assets/8738ccad54ddb001.webp 328w, /site-assets/bde6305f51f8b00b.webp 492w, /site-assets/c14a2122baed4409.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Basket Random" loading="lazy" decoding="async" />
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
                        <img className="GameCardImage_img__K1EcA" src="/site-assets/1badeff19a0fea8e.webp" srcSet="/site-assets/1badeff19a0fea8e.webp 160w, /site-assets/37d330c58691370c.webp 240w, /site-assets/f9002f05a3d55581.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Run 3" loading="lazy" decoding="async" />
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
                <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/game/extreme-car-driving-simulator" lang="en"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/es/game/extreme-car-driving-simulator" lang="es"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt/game/extreme-car-driving-simulator" lang="pt"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/de/game/extreme-car-driving-simulator" lang="de"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi/game/extreme-car-driving-simulator" lang="hi"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
              </li>
              <li>
                <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr/game/extreme-car-driving-simulator" lang="tr"><img className="LocaleSwitcher_flag__Z1u7U" style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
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
            <h2 className="ShareModal_modalTitle___ng6A">Spread the joy, share Radical Rappelling with your friends!</h2>
            <div className="ShareModal_linkField__KYDGC">
              <input readOnly aria-label="Share link" defaultValue="https://www.hahagames.com/game/radical-rappelling" />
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
            <div className="ShareModal_embedBlock__i0iPF">
              <p className="ShareModal_embedLabel__ttUuP">Embed this game on your site</p>
              <div className="ShareModal_linkField__KYDGC">
                <input readOnly aria-label="Embed code" defaultValue={"<iframe src=\"https://www.hahagames.com/embed/radical-rappelling\" title=\"Radical Rappelling on HahaGames\" style=\"width: 100%; aspect-ratio: 16 / 9; border: 0;\" allow=\"fullscreen; accelerometer; autoplay; camera; clipboard-read; clipboard-write; encrypted-media; focus-without-user-activation *; gamepad *; geolocation; gyroscope; microphone; payment; picture-in-picture; publickey-credentials-create; publickey-credentials-get; screen-wake-lock; speaker-selection; storage-access; web-share; xr-spatial-tracking; attribution-reporting; browsing-topics;\" allowfullscreen loading=\"lazy\"></iframe><p><a href=\"https://www.hahagames.com/game/radical-rappelling\">Play Radical Rappelling on HahaGames</a></p>"} />
                <button className="ShareModal_copy__RdVxA CopyField_button__H1sQX items-center justify-end min-w-[62px] select-none" type="button" aria-label="Copy embed code">Copy</button>
                <span className={"\x73r-only"} role="status" aria-live="polite" />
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
        <div className="Modal_modal_content__aEewM Controls_modals__jQEeF min-w-[100px] [@media(max-width:520px)]:right-[16px]">
          <div className="Modal_close__ESLrT right-[15px]">
            <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
            </svg>
          </div>
          <div>
            <h2 className="ShareModal_modalTitle___ng6A">Spread the joy, share Radical Rappelling with your friends!</h2>
            <div className="ShareModal_linkField__KYDGC">
              <input readOnly aria-label="Share link" defaultValue="https://www.hahagames.com/game/radical-rappelling" />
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
            <div className="ShareModal_embedBlock__i0iPF">
              <p className="ShareModal_embedLabel__ttUuP">Embed this game on your site</p>
              <div className="ShareModal_linkField__KYDGC">
                <input readOnly aria-label="Embed code" defaultValue={"<iframe src=\"https://www.hahagames.com/embed/radical-rappelling\" title=\"Radical Rappelling on HahaGames\" style=\"width: 100%; aspect-ratio: 16 / 9; border: 0;\" allow=\"fullscreen; accelerometer; autoplay; camera; clipboard-read; clipboard-write; encrypted-media; focus-without-user-activation *; gamepad *; geolocation; gyroscope; microphone; payment; picture-in-picture; publickey-credentials-create; publickey-credentials-get; screen-wake-lock; speaker-selection; storage-access; web-share; xr-spatial-tracking; attribution-reporting; browsing-topics;\" allowfullscreen loading=\"lazy\"></iframe><p><a href=\"https://www.hahagames.com/game/radical-rappelling\">Play Radical Rappelling on HahaGames</a></p>"} />
                <button className="ShareModal_copy__RdVxA CopyField_button__H1sQX items-center justify-end min-w-[62px] select-none" type="button" aria-label="Copy embed code">Copy</button>
                <span className={"\x73r-only"} role="status" aria-live="polite" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="Modal_modal__Kv5pC [overflow-y:auto] [will-change:transform,opacity]">
        <div className="Modal_modal_content__aEewM EmbedModal_embedModal__m3rKU max-w-[574px] min-w-[100px] [@media(max-width:520px)]:right-[16px]">
          <div className="Modal_close__ESLrT right-[15px]">
            <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
            </svg>
          </div>
          <div className="EmbedModal_contentContainer__XS0cm">
            <h2 className="EmbedModal_modalTitle__dF0x5">Embed Radical Rappelling on your website!</h2>
            <div className="EmbedModal_linkField__gxbJL">
              <input readOnly aria-label="Embed code" defaultValue={"<iframe src=\"https://www.hahagames.com/embed/radical-rappelling\" title=\"Radical Rappelling on HahaGames\" style=\"width: 100%; aspect-ratio: 16 / 9; border: 0;\" allow=\"fullscreen; accelerometer; autoplay; camera; clipboard-read; clipboard-write; encrypted-media; focus-without-user-activation *; gamepad *; geolocation; gyroscope; microphone; payment; picture-in-picture; publickey-credentials-create; publickey-credentials-get; screen-wake-lock; speaker-selection; storage-access; web-share; xr-spatial-tracking; attribution-reporting; browsing-topics;\" allowfullscreen loading=\"lazy\"></iframe><p><a href=\"https://www.hahagames.com/game/radical-rappelling\">Play Radical Rappelling on HahaGames</a></p>"} />
              <button className="EmbedModal_copy__b6vpa CopyField_button__H1sQX items-center justify-end min-w-[62px] select-none" type="button" aria-label="Copy embed code">Copy</button>
              <span className={"\x73r-only"} role="status" aria-live="polite" />
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
