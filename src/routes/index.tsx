import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Play Free Online Games 🕹️ HahaGames" },
      { name: "description", content: "🎮 Play thousands of free online games at HahaGames: arcade games, puzzle games, action games, sports games, shooting games, and more in your browser!" },
      { property: "og:title", content: "Play Free Online Games 🕹️ HahaGames" },
      { property: "og:description", content: "🎮 Play thousands of free online games at HahaGames: arcade games, puzzle games, action games, sports games, shooting games, and more in your browser!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "dir": "ltr", "lang": "en" }, body: { "data-site-import-popup-incomplete": "document-menu-ownership" } } },
  component: Index,
});

function Index() {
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

  return (
    <>
      <style>{capturedCSS}</style>
      <div id="__next">
        <div id="cloudflare-captcha-common-widget" />
        <div className="LandingTemplate_container__s0m0a flex flex-col justify-between" data-site-import-carousel-root="0">
          <a className="LandingTemplate_skipLink__EC_xi" href="#main-content">Skip to games</a>
          <ImportedHeader />
          <div className="LandingTemplate_mainContent__12PQq [overflow:hidden_overlay] [@media(min-width:1600px)]:self-end">
            <div className="Menu_container__ba_5p [left:0px] [overflow:hidden] [@media(max-width:1023px)]:[left:0px]" id="site-nav">
              <div className="Menu_menuHeader__OGFAb">
                <div className="Menu_topHeader__GJN4H items-center flex justify-between min-w-[232px]">
                  <button className="Menu_back__7i6va items-center flex justify-center [cursor:pointer]" aria-label="Close menu">
                    <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="m13.59 12 4.454-4.453a1.126 1.126 0 0 0-1.59-1.594L12 10.406 7.547 5.953a1.127 1.127 0 0 0-1.594 1.594L10.406 12l-4.453 4.453a1.127 1.127 0 0 0 1.594 1.594L12 13.594l4.453 4.453a1.127 1.127 0 0 0 1.594-1.594L13.59 12Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="Menu_itemContainer__gpEeP [overflow-y:auto] [scrollbar-width:none] [@media(min-width:1024px)]:relative [@media(min-width:1024px)]:top-[20px]">
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Home" data-text="Home" href="/" target="_self">
                  <div className="MenuItem_container__29P70 MenuItem_active__69OKb activeMenuItem items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5fb17ed147fb1c1a-9de6b9e8cf5a2ad642ba3fe4c5d6e76a.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Home</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="History" data-text="History" href="/history" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/71f2487bae576ce1-b16dd991bb559e06197adea37c2bc891.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">History</p>
                  </div>
                </a>
                <button className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                  <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/a8647cae5af44711-4e049723499dc27a356ef4bf52bbb9de.png\")" } as CSSProperties} />
                  <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Random</p>
                </button>
                <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="halloween">
                  <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Halloween" data-text="Halloween" href="/tags/halloween" target="_self">
                    <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                      <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
                      <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Halloween</p>
                    </div>
                  </a>
                </div>
                <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="christmas">
                  <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Christmas" data-text="Christmas" href="/tags/christmas" target="_self">
                    <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                      <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/af1d613764746acd-bc5e5136732fa4733b78ade697306101.png\")" } as CSSProperties} />
                      <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Christmas</p>
                    </div>
                  </a>
                </div>
                <div className="Menu_seasonalItem__HIx8b" data-season-hub-only="winter">
                  <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Winter" data-text="Winter" href="/tags/winter" target="_self">
                    <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                      <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"data:,\")" } as CSSProperties} />
                      <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Winter</p>
                    </div>
                  </a>
                </div>
                <div className="Divider_divider__wn2K3" />
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label=".IO" data-text=".IO" href="/categories/io" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/ad20e919b2c1dd27-69fc239523f8ea0fe69a1c27e9ccc134.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">.IO</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Action" data-text="Action" href="/categories/action" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/398050cba9adc83b-6ddabeba7c32fbc5101547ebd6b4d130.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Action</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Adventure" data-text="Adventure" href="/categories/adventure" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/5cd4ac8fb080c5d0-7b5fd3f3ed65590385f942e53729da55.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Adventure</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Arcade" data-text="Arcade" href="/categories/arcade" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/168572d1f05af6c4-1ef8ab50cce6a34f42aead35b4bc8436.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Arcade</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Beauty" data-text="Beauty" href="/categories/beauty" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b290e0c160bfc337-76624a1463b42d1bed5a516199dfa76a.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Beauty</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Casual" data-text="Casual" href="/categories/casual" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/803c7b53fdd83bc5-b8dd0af9f85a2c0b4f4d43d00d7cdc9e.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Casual</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Clicker" data-text="Clicker" href="/categories/clicker" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/11e6718dc5b8b547-dfa759c8a5830bafa333a33f6763b83e.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Clicker</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Driving" data-text="Driving" href="/categories/driving" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/b8248c77b2a79944-bd631e72c9179c17f1fbfc2e65953b60.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Driving</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Puzzle" data-text="Puzzle" href="/categories/puzzle" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/f4e261c1342e1b63-cfeb122755144c6bcb2a19bbabc363bc.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Puzzle</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Shooting" data-text="Shooting" href="/categories/shooting" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/12b34440a1242864-870079cb912b25d2ca46961530d68052.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Shooting</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Sports" data-text="Sports" href="/categories/sports" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/fbc95cd489286435-f4a2e0567c2da33e43d2d31b0ec8cf92.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Sports</p>
                  </div>
                </a>
                <div className="Divider_divider__wn2K3" />
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Unblocked" data-text="Unblocked" href="/tags/unblocked" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/bc427122ba284be9-f6c102f0d9c16cc44403bce6535447f3.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Unblocked</p>
                  </div>
                </a>
                <a className="NavLink_link__TbASG MenuItem_link__UAbmL" aria-label="Tags" data-text="Tags" href="/tags" target="_self">
                  <div className="MenuItem_container__29P70 items-center flex [cursor:pointer]">
                    <div className="MenuItem_svgIcon__YUTQh" style={{ width: "24px", height: "24px", maskImage: "url(\"/site-assets/4f48222ae3d164b7-64b08b0d312e535d49c6037c5ca22e3b.png\")" } as CSSProperties} />
                    <p className="MenuItem_itemName__h_AF5 [-webkit-box-orient:vertical] [-webkit-line-clamp:1] [display:-webkit-box] [font-size:16px] [letter-spacing:0.25px] [line-height:normal] [overflow:hidden]">Tags</p>
                  </div>
                </a>
              </div>
            </div>
            <main className="LandingTemplate_main__vPBHt [flex-shrink:0] [min-height:100%]" id="main-content" tabIndex={-1}>
              <h1 className={"\x73r-only absolute! whitespace-nowrap [border:0px] [clip:rect(0px,0px,0px,0px)] [overflow:hidden]"}>Free Online Games</h1>
              <div className="Home_container__lkn3P flex flex-col [@media(max-width:520px)]:[overflow:visible]">
                <div className="Home_slidersContainer__jb4JZ [overflow:hidden]">
                  <div className="ContinuePlaying_continue__Dfvn7 ContinuePlaying_empty__QGMIW">
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Jump back in" data-text="Jump back in" href="/history" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Jump back in</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/history" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO relative">
                      <div className="GameShelf_grid__al7G4 grid [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                        <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                          <div className="GameShelf_placeholder__1cX5X GameShelf_loading__G_O6K aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="RecommendedBanner_banner__9vKEK [border-radius:var(--radius-lg)]">
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <h2 className="RecommendedBanner_title__5FlaE items-center flex gap-[8px] [font-weight:700] [line-height:115%]">Trending now 🔥</h2>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/trending" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <ul className="RecommendedBanner_mosaic__jwTH2 grid gap-[8px] list-none [grid-template-columns:repeat(var(--cols),minmax(0,1fr))]">
                      <li className="RecommendedBanner_lead__v3vSV [grid-area:span_2/span_2]">
                        <div className="GameCard_container__UNh_d GameCard_large__Ia2xu relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/flip-duel">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Flip Duel" fetchPriority="high" loading="eager" decoding="async" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" srcSet="/site-assets/161f8361b85cd20e.webp 160w, /site-assets/161f8361b85cd20e.webp 240w, /site-assets/161f8361b85cd20e.webp 320w, /site-assets/161f8361b85cd20e.webp 328w, /site-assets/6f3c8b721a3ec155.webp 492w, /site-assets/80059921ff9d9401.webp 656w, /site-assets/80059921ff9d9401.webp 1200w, /site-assets/80059921ff9d9401.webp 1920w, /site-assets/80059921ff9d9401.webp 2048w, /site-assets/80059921ff9d9401.webp 3840w" src="/site-assets/80059921ff9d9401.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Flip Duel</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/fashion-fiesta">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Fashion Fiesta" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6b2137a9d95697f1.webp 160w, /site-assets/2d77c4656f81c27b.webp 240w, /site-assets/d0f8484fdf0966b9.webp 320w, /site-assets/d0f8484fdf0966b9.webp 328w, /site-assets/d0f8484fdf0966b9.webp 492w, /site-assets/d0f8484fdf0966b9.webp 656w, /site-assets/d0f8484fdf0966b9.webp 1200w, /site-assets/d0f8484fdf0966b9.webp 1920w, /site-assets/d0f8484fdf0966b9.webp 2048w, /site-assets/d0f8484fdf0966b9.webp 3840w" src="/site-assets/d0f8484fdf0966b9.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Fashion Fiesta</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/snakearea-io">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="SnakeArea.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/29730b9e9d15d04d.webp 160w, /site-assets/4dec7691a6e83b0e.webp 240w, /site-assets/c9a4fbd373057872.webp 320w, /site-assets/c9a4fbd373057872.webp 328w, /site-assets/c9a4fbd373057872.webp 492w, /site-assets/c9a4fbd373057872.webp 656w, /site-assets/c9a4fbd373057872.webp 1200w, /site-assets/c9a4fbd373057872.webp 1920w, /site-assets/c9a4fbd373057872.webp 2048w, /site-assets/c9a4fbd373057872.webp 3840w" src="/site-assets/c9a4fbd373057872.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">SnakeArea.io</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/paint-or-hunt">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Paint or Hunt" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/84d9f891ee7b7fb9.webp 160w, /site-assets/e16f20efdd3bab62.webp 240w, /site-assets/50558b699c2d6564.webp 320w, /site-assets/50558b699c2d6564.webp 328w, /site-assets/50558b699c2d6564.webp 492w, /site-assets/50558b699c2d6564.webp 656w, /site-assets/50558b699c2d6564.webp 1200w, /site-assets/50558b699c2d6564.webp 1920w, /site-assets/50558b699c2d6564.webp 2048w, /site-assets/50558b699c2d6564.webp 3840w" src="/site-assets/50558b699c2d6564.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Paint or Hunt</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 8.5</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/pizza-tower">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Pizza Tower" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/34f25a363b4eea55.webp 160w, /site-assets/767af9162bde1041.webp 240w, /site-assets/96584d04bb290129.webp 320w, /site-assets/96584d04bb290129.webp 328w, /site-assets/96584d04bb290129.webp 492w, /site-assets/96584d04bb290129.webp 656w, /site-assets/96584d04bb290129.webp 1200w, /site-assets/96584d04bb290129.webp 1920w, /site-assets/96584d04bb290129.webp 2048w, /site-assets/96584d04bb290129.webp 3840w" src="/site-assets/96584d04bb290129.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Pizza Tower</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u">
                            <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                              <span>Hot</span>
                              <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/slope">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Slope" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5c0c709c58ff0807.webp 160w, /site-assets/6b554fd92cec1345.webp 240w, /site-assets/1ec039368d4f5bfe.webp 320w, /site-assets/1ec039368d4f5bfe.webp 328w, /site-assets/1ec039368d4f5bfe.webp 492w, /site-assets/1ec039368d4f5bfe.webp 656w, /site-assets/1ec039368d4f5bfe.webp 1200w, /site-assets/1ec039368d4f5bfe.webp 1920w, /site-assets/1ec039368d4f5bfe.webp 2048w, /site-assets/1ec039368d4f5bfe.webp 3840w" src="/site-assets/1ec039368d4f5bfe.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Slope</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/a-shedletsky-pov">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="A Shedletsky POV" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w, /site-assets/c7f000862bc141d1.webp 240w, /site-assets/5de54ba0ab266e90.webp 320w, /site-assets/5de54ba0ab266e90.webp 328w, /site-assets/5de54ba0ab266e90.webp 492w, /site-assets/5de54ba0ab266e90.webp 656w, /site-assets/5de54ba0ab266e90.webp 1200w, /site-assets/5de54ba0ab266e90.webp 1920w, /site-assets/5de54ba0ab266e90.webp 2048w, /site-assets/5de54ba0ab266e90.webp 3840w" src="/site-assets/5de54ba0ab266e90.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">A Shedletsky POV</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/race-survival-arena-king">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Race Survival: Arena King" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w, /site-assets/466900a18a1cbc94.webp 320w, /site-assets/466900a18a1cbc94.webp 328w, /site-assets/466900a18a1cbc94.webp 492w, /site-assets/466900a18a1cbc94.webp 656w, /site-assets/466900a18a1cbc94.webp 1200w, /site-assets/466900a18a1cbc94.webp 1920w, /site-assets/466900a18a1cbc94.webp 2048w, /site-assets/466900a18a1cbc94.webp 3840w" src="/site-assets/466900a18a1cbc94.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Race Survival: Arena King</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u">
                            <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                              <span>Hot</span>
                              <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Traffic Jam 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/6847cd9948aad594.webp 240w, /site-assets/a73c22a4ca3d083a.webp 320w, /site-assets/a73c22a4ca3d083a.webp 328w, /site-assets/a73c22a4ca3d083a.webp 492w, /site-assets/a73c22a4ca3d083a.webp 656w, /site-assets/a73c22a4ca3d083a.webp 1200w, /site-assets/a73c22a4ca3d083a.webp 1920w, /site-assets/a73c22a4ca3d083a.webp 2048w, /site-assets/a73c22a4ca3d083a.webp 3840w" src="/site-assets/a73c22a4ca3d083a.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Traffic Jam 3D</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u">
                            <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                              <span>Hot</span>
                              <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Drift Hunters" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w, /site-assets/4e995ef7e64f9d9e.webp 328w, /site-assets/4e995ef7e64f9d9e.webp 492w, /site-assets/4e995ef7e64f9d9e.webp 656w, /site-assets/4e995ef7e64f9d9e.webp 1200w, /site-assets/4e995ef7e64f9d9e.webp 1920w, /site-assets/4e995ef7e64f9d9e.webp 2048w, /site-assets/4e995ef7e64f9d9e.webp 3840w" src="/site-assets/4e995ef7e64f9d9e.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Drift Hunters</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u">
                            <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                              <span>Hot</span>
                              <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Moto X3M Original" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/462da33c7e45fac2.webp 160w, /site-assets/12c63c60d5bcee13.webp 240w, /site-assets/bd99c25a41b0af9b.webp 320w, /site-assets/bd99c25a41b0af9b.webp 328w, /site-assets/bd99c25a41b0af9b.webp 492w, /site-assets/bd99c25a41b0af9b.webp 656w, /site-assets/bd99c25a41b0af9b.webp 1200w, /site-assets/bd99c25a41b0af9b.webp 1920w, /site-assets/bd99c25a41b0af9b.webp 2048w, /site-assets/bd99c25a41b0af9b.webp 3840w" src="/site-assets/bd99c25a41b0af9b.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Moto X3M Original</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u">
                            <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                              <span>Hot</span>
                              <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/obby-world-squid-escape">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Obby World: Squid Escape" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/733debdec1e34678.webp 160w, /site-assets/492ab884248f27e0.webp 240w, /site-assets/d4a158e44e7ae37d.webp 320w, /site-assets/d4a158e44e7ae37d.webp 328w, /site-assets/d4a158e44e7ae37d.webp 492w, /site-assets/d4a158e44e7ae37d.webp 656w, /site-assets/d4a158e44e7ae37d.webp 1200w, /site-assets/d4a158e44e7ae37d.webp 1920w, /site-assets/d4a158e44e7ae37d.webp 2048w, /site-assets/d4a158e44e7ae37d.webp 3840w" src="/site-assets/d4a158e44e7ae37d.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Obby World: Squid Escape</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 8.8</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/granny">
                            <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Granny" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/ddc58eecdde0ca79.webp 240w, /site-assets/6b9b1882cd6674a2.webp 320w, /site-assets/6b9b1882cd6674a2.webp 328w, /site-assets/6b9b1882cd6674a2.webp 492w, /site-assets/6b9b1882cd6674a2.webp 656w, /site-assets/6b9b1882cd6674a2.webp 1200w, /site-assets/6b9b1882cd6674a2.webp 1920w, /site-assets/6b9b1882cd6674a2.webp 2048w, /site-assets/6b9b1882cd6674a2.webp 3840w" src="/site-assets/6b9b1882cd6674a2.webp" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Granny</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u">
                            <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                              <span>Hot</span>
                              <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/wacky-flip">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c6a416654eaa0251.webp" srcSet="/site-assets/c6a416654eaa0251.webp 160w, /site-assets/2ee8e80908329346.webp 240w, /site-assets/8e8d9a5c4f060644.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wacky Flip" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Wacky Flip</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u">
                            <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                              <span>Hot</span>
                              <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys-2">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/323be2eb83d31573.webp" srcSet="/site-assets/323be2eb83d31573.webp 160w, /site-assets/8c7dcf3d0979567e.webp 240w, /site-assets/bc25d77cc8b77312.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's 2" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Five Nights at Freddy's 2</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/basket-random">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6973cee74450239a.webp" srcSet="/site-assets/6973cee74450239a.webp 160w, /site-assets/88e8646b707acfae.webp 240w, /site-assets/a6d70883673cb03a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Basket Random" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Basket Random</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/snow-rider-3d">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/b0516137ded5bb09.webp" srcSet="/site-assets/b0516137ded5bb09.webp 160w, /site-assets/19750d93cb7f3544.webp 240w, /site-assets/e0f78dc65e07cf9b.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snow Rider 3D" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Snow Rider 3D</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/run-3">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1badeff19a0fea8e.webp" srcSet="/site-assets/1badeff19a0fea8e.webp 160w, /site-assets/37d330c58691370c.webp 240w, /site-assets/f9002f05a3d55581.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Run 3" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Run 3</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/veck-io">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/0e89b0b34320dac1.webp" srcSet="/site-assets/0e89b0b34320dac1.webp 160w, /site-assets/815c4f312b88490b.webp 240w, /site-assets/6a1737c9daa39926.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Veck.io" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Veck.io</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/get-yoked">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/080b93c470778100.webp" srcSet="/site-assets/080b93c470778100.webp 160w, /site-assets/bac4b36591dbcbec.webp 240w, /site-assets/90b0b52840ff61dc.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GET YOKED" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">GET YOKED</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                      <li className="">
                        <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                          <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys">
                            <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                              <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/08f4931b2d679e49.webp" srcSet="/site-assets/08f4931b2d679e49.webp 160w, /site-assets/0242418a5be8d289.webp 240w, /site-assets/cdc9af759ce76a5c.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's" loading="lazy" decoding="async" />
                            </div>
                            <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                              <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Five Nights at Freddy's</span>
                              <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                              </span>
                            </span>
                          </a>
                          <div className="GameCard_labelWr__OUn_u" />
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label={"New & featured games"} data-text={"New & featured games"} href="/categories/new" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">New &amp; featured games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/new" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/robby-the-lava-tsunami">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Robby The Lava Tsunami" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/ba26b10450510fb1.webp 160w, /site-assets/205bb9e2b9732299.webp 240w, /site-assets/8178c66ad80278b6.webp 320w, /site-assets/8178c66ad80278b6.webp 328w, /site-assets/8178c66ad80278b6.webp 492w, /site-assets/8178c66ad80278b6.webp 656w, /site-assets/8178c66ad80278b6.webp 1200w, /site-assets/8178c66ad80278b6.webp 1920w, /site-assets/8178c66ad80278b6.webp 2048w, /site-assets/8178c66ad80278b6.webp 3840w" src="/site-assets/8178c66ad80278b6.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Robby The Lava Tsunami</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/agent-sniper-city">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Agent Sniper City" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/d536ac28d00fcce3.webp 160w, /site-assets/c6d4a5a6fc2316e4.webp 240w, /site-assets/a8c8031879ed9f58.webp 320w, /site-assets/a8c8031879ed9f58.webp 328w, /site-assets/a8c8031879ed9f58.webp 492w, /site-assets/a8c8031879ed9f58.webp 656w, /site-assets/a8c8031879ed9f58.webp 1200w, /site-assets/a8c8031879ed9f58.webp 1920w, /site-assets/a8c8031879ed9f58.webp 2048w, /site-assets/a8c8031879ed9f58.webp 3840w" src="/site-assets/a8c8031879ed9f58.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Agent Sniper City</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/stack-ball-3d">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Stack Ball 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/2edada70757a3298.webp 160w, /site-assets/99f1c4270fff2185.webp 240w, /site-assets/f93c8205e595b565.webp 320w, /site-assets/f93c8205e595b565.webp 328w, /site-assets/f93c8205e595b565.webp 492w, /site-assets/f93c8205e595b565.webp 656w, /site-assets/f93c8205e595b565.webp 1200w, /site-assets/f93c8205e595b565.webp 1920w, /site-assets/f93c8205e595b565.webp 2048w, /site-assets/f93c8205e595b565.webp 3840w" src="/site-assets/f93c8205e595b565.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Stack Ball 3D</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/knife-tower">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Knife Tower" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6ff33ddedc30f47a.webp 160w, /site-assets/0d7f0710f8da18b0.webp 240w, /site-assets/e0f6b8b403da4df7.webp 320w, /site-assets/e0f6b8b403da4df7.webp 328w, /site-assets/e0f6b8b403da4df7.webp 492w, /site-assets/e0f6b8b403da4df7.webp 656w, /site-assets/e0f6b8b403da4df7.webp 1200w, /site-assets/e0f6b8b403da4df7.webp 1920w, /site-assets/e0f6b8b403da4df7.webp 2048w, /site-assets/e0f6b8b403da4df7.webp 3840w" src="/site-assets/e0f6b8b403da4df7.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Knife Tower</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 7.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/school-escape-obby">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="School Escape Obby" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/7b842b45a2b22a93.webp 160w, /site-assets/70eec2495591d96c.webp 240w, /site-assets/376d1b155ab5009c.webp 320w, /site-assets/376d1b155ab5009c.webp 328w, /site-assets/376d1b155ab5009c.webp 492w, /site-assets/376d1b155ab5009c.webp 656w, /site-assets/376d1b155ab5009c.webp 1200w, /site-assets/376d1b155ab5009c.webp 1920w, /site-assets/376d1b155ab5009c.webp 2048w, /site-assets/376d1b155ab5009c.webp 3840w" src="/site-assets/376d1b155ab5009c.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">School Escape Obby</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/mushroom-runners">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Mushroom Runners" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/3306975fcefaddb6.webp 160w, /site-assets/fa1009e6efe40ba3.webp 240w, /site-assets/d24af302f171fbb1.webp 320w, /site-assets/d24af302f171fbb1.webp 328w, /site-assets/d24af302f171fbb1.webp 492w, /site-assets/d24af302f171fbb1.webp 656w, /site-assets/d24af302f171fbb1.webp 1200w, /site-assets/d24af302f171fbb1.webp 1920w, /site-assets/d24af302f171fbb1.webp 2048w, /site-assets/d24af302f171fbb1.webp 3840w" src="/site-assets/d24af302f171fbb1.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Mushroom Runners</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/dunkin-beanz">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Dunkin Beanz" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/63db5fccf0db0802.webp 160w, /site-assets/8ea255be825d8080.webp 240w, /site-assets/3321d6770063f1f9.webp 320w, /site-assets/3321d6770063f1f9.webp 328w, /site-assets/3321d6770063f1f9.webp 492w, /site-assets/3321d6770063f1f9.webp 656w, /site-assets/3321d6770063f1f9.webp 1200w, /site-assets/3321d6770063f1f9.webp 1920w, /site-assets/3321d6770063f1f9.webp 2048w, /site-assets/3321d6770063f1f9.webp 3840w" src="/site-assets/3321d6770063f1f9.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Dunkin Beanz</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/motocross-3d">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Motocross 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/6967959c8647f4d7.webp 160w, /site-assets/b9621b6a975924f5.webp 240w, /site-assets/f3ae453b27998a51.webp 320w, /site-assets/f3ae453b27998a51.webp 328w, /site-assets/f3ae453b27998a51.webp 492w, /site-assets/f3ae453b27998a51.webp 656w, /site-assets/f3ae453b27998a51.webp 1200w, /site-assets/f3ae453b27998a51.webp 1920w, /site-assets/f3ae453b27998a51.webp 2048w, /site-assets/f3ae453b27998a51.webp 3840w" src="/site-assets/f3ae453b27998a51.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Motocross 3D</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/fish-escape-screw-sort">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Fish Escape: Screw Sort" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/fb9dd3a3bc40ca05.webp 160w, /site-assets/66b26a3ac0498b63.webp 240w, /site-assets/1ee80966d89f7f70.webp 320w, /site-assets/1ee80966d89f7f70.webp 328w, /site-assets/1ee80966d89f7f70.webp 492w, /site-assets/1ee80966d89f7f70.webp 656w, /site-assets/1ee80966d89f7f70.webp 1200w, /site-assets/1ee80966d89f7f70.webp 1920w, /site-assets/1ee80966d89f7f70.webp 2048w, /site-assets/1ee80966d89f7f70.webp 3840w" src="/site-assets/1ee80966d89f7f70.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Fish Escape: Screw Sort</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/strike-zone">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c899c96e4400f30f.webp" srcSet="/site-assets/c899c96e4400f30f.webp 160w, /site-assets/3e0df6f155c411e2.webp 240w, /site-assets/a91d4edd2ea6c32d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Strike Zone" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Strike Zone</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/meme-dash-battle-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/a3cf406bb7a98568.webp" srcSet="/site-assets/a3cf406bb7a98568.webp 160w, /site-assets/a8b321cf6bc7b9c4.webp 240w, /site-assets/5dfe2f6d615882a1.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Meme Dash: Battle 2!" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Meme Dash: Battle 2!</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/tennis-orbit">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/a2919c121f8cd61d.webp" srcSet="/site-assets/a2919c121f8cd61d.webp 160w, /site-assets/295d582481728bfe.webp 240w, /site-assets/6311b6390e64dda7.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Tennis Orbit" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Tennis Orbit</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_new__PFvdb items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>New</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/169bae14c8c00539-6a4c47af205775bcdfe3400400c845bb.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label={"Previous games: New & featured games"}>
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label={"Next games: New & featured games"}>
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label=".IO games" data-text=".IO games" href="/categories/io" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">.IO games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/io" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/bloxd-io">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Bloxd.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/da0c64403416f865.webp 160w, /site-assets/587861911a707b62.webp 240w, /site-assets/3c38d06c0ed3ac61.webp 320w, /site-assets/3c38d06c0ed3ac61.webp 328w, /site-assets/3c38d06c0ed3ac61.webp 492w, /site-assets/3c38d06c0ed3ac61.webp 656w, /site-assets/3c38d06c0ed3ac61.webp 1200w, /site-assets/3c38d06c0ed3ac61.webp 1920w, /site-assets/3c38d06c0ed3ac61.webp 2048w, /site-assets/3c38d06c0ed3ac61.webp 3840w" src="/site-assets/3c38d06c0ed3ac61.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Bloxd.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/rocketgoal-io">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="RocketGoal.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/8c4eaadec8798222.webp 160w, /site-assets/1843702a77171b31.webp 240w, /site-assets/88e98a32477cf1b3.webp 320w, /site-assets/88e98a32477cf1b3.webp 328w, /site-assets/88e98a32477cf1b3.webp 492w, /site-assets/88e98a32477cf1b3.webp 656w, /site-assets/88e98a32477cf1b3.webp 1200w, /site-assets/88e98a32477cf1b3.webp 1920w, /site-assets/88e98a32477cf1b3.webp 2048w, /site-assets/88e98a32477cf1b3.webp 3840w" src="/site-assets/88e98a32477cf1b3.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">RocketGoal.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/2v2-io">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="2v2.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/1368c50064b1d6b7.webp 160w, /site-assets/a22e82f56fbe96f2.webp 240w, /site-assets/bdf110f8623b6111.webp 320w, /site-assets/bdf110f8623b6111.webp 328w, /site-assets/bdf110f8623b6111.webp 492w, /site-assets/bdf110f8623b6111.webp 656w, /site-assets/bdf110f8623b6111.webp 1200w, /site-assets/bdf110f8623b6111.webp 1920w, /site-assets/bdf110f8623b6111.webp 2048w, /site-assets/bdf110f8623b6111.webp 3840w" src="/site-assets/bdf110f8623b6111.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">2v2.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/ships-3d">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Ships 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/61aa283bb474620e.webp 160w, /site-assets/c67e2243e5ed1b01.webp 240w, /site-assets/978e1c95498c7564.webp 320w, /site-assets/978e1c95498c7564.webp 328w, /site-assets/978e1c95498c7564.webp 492w, /site-assets/978e1c95498c7564.webp 656w, /site-assets/978e1c95498c7564.webp 1200w, /site-assets/978e1c95498c7564.webp 1920w, /site-assets/978e1c95498c7564.webp 2048w, /site-assets/978e1c95498c7564.webp 3840w" src="/site-assets/978e1c95498c7564.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Ships 3D</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9 items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Top rated</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/deadshot-io">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="DEADSHOT .io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/b0b37cb1ec98ce58.webp 160w, /site-assets/572701314a97ce1e.webp 240w, /site-assets/1db18a0634f6f670.webp 320w, /site-assets/1db18a0634f6f670.webp 328w, /site-assets/1db18a0634f6f670.webp 492w, /site-assets/1db18a0634f6f670.webp 656w, /site-assets/1db18a0634f6f670.webp 1200w, /site-assets/1db18a0634f6f670.webp 1920w, /site-assets/1db18a0634f6f670.webp 2048w, /site-assets/1db18a0634f6f670.webp 3840w" src="/site-assets/1db18a0634f6f670.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">DEADSHOT .io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/football-bros">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Football Bros" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/9605e548983b34dc.webp 160w, /site-assets/f45065ddc756ad85.webp 240w, /site-assets/5af98c28f1027331.webp 320w, /site-assets/5af98c28f1027331.webp 328w, /site-assets/5af98c28f1027331.webp 492w, /site-assets/5af98c28f1027331.webp 656w, /site-assets/5af98c28f1027331.webp 1200w, /site-assets/5af98c28f1027331.webp 1920w, /site-assets/5af98c28f1027331.webp 2048w, /site-assets/5af98c28f1027331.webp 3840w" src="/site-assets/5af98c28f1027331.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Football Bros</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/tsunamis-io">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Tsunamis.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/229b48898de54329.webp 160w, /site-assets/66c71af529c4c832.webp 240w, /site-assets/fc97c8bca4f091e9.webp 320w, /site-assets/fc97c8bca4f091e9.webp 328w, /site-assets/fc97c8bca4f091e9.webp 492w, /site-assets/fc97c8bca4f091e9.webp 656w, /site-assets/fc97c8bca4f091e9.webp 1200w, /site-assets/fc97c8bca4f091e9.webp 1920w, /site-assets/fc97c8bca4f091e9.webp 2048w, /site-assets/fc97c8bca4f091e9.webp 3840w" src="/site-assets/fc97c8bca4f091e9.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Tsunamis.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/netquel">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Netquel" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/a74f648d103034f9.webp 160w, /site-assets/80e4bee3eaebaa79.webp 240w, /site-assets/0bf985db4391b96c.webp 320w, /site-assets/0bf985db4391b96c.webp 328w, /site-assets/0bf985db4391b96c.webp 492w, /site-assets/0bf985db4391b96c.webp 656w, /site-assets/0bf985db4391b96c.webp 1200w, /site-assets/0bf985db4391b96c.webp 1920w, /site-assets/0bf985db4391b96c.webp 2048w, /site-assets/0bf985db4391b96c.webp 3840w" src="/site-assets/0bf985db4391b96c.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Netquel</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/meeland-io">
                                  <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Meeland.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/cd2a07c1af4da508.webp 160w, /site-assets/909446c0b53e0420.webp 240w, /site-assets/ba14ccd3e714ace6.webp 320w, /site-assets/ba14ccd3e714ace6.webp 328w, /site-assets/ba14ccd3e714ace6.webp 492w, /site-assets/ba14ccd3e714ace6.webp 656w, /site-assets/ba14ccd3e714ace6.webp 1200w, /site-assets/ba14ccd3e714ace6.webp 1920w, /site-assets/ba14ccd3e714ace6.webp 2048w, /site-assets/ba14ccd3e714ace6.webp 3840w" src="/site-assets/ba14ccd3e714ace6.webp" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Meeland.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/frontwars-io">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/35a41e1b9c0b4738.webp" srcSet="/site-assets/35a41e1b9c0b4738.webp 160w, /site-assets/30eae54096b692ce.webp 240w, /site-assets/e463a2e86828eb6a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FrontWars.io" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">FrontWars.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/snakearea-io">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/29730b9e9d15d04d.webp" srcSet="/site-assets/29730b9e9d15d04d.webp 160w, /site-assets/4dec7691a6e83b0e.webp 240w, /site-assets/c9a4fbd373057872.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SnakeArea.io" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">SnakeArea.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/veck-io">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/0e89b0b34320dac1.webp" srcSet="/site-assets/0e89b0b34320dac1.webp 160w, /site-assets/815c4f312b88490b.webp 240w, /site-assets/6a1737c9daa39926.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Veck.io" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Veck.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: .IO games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: .IO games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="MultiRowGameSlider_container__80OAB Home_mostPopularSlider__wbN8Z relative [contain-intrinsic-size:auto_418px] [content-visibility:auto]">
                    <div className="MultiRowGameSlider_controls__zXGwV items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Most popular 🏆" data-text="Most popular 🏆" href="/categories/popular" target="_self">
                        <h2 className="MultiRowGameSlider_multiRowSliderTitle__pgwtd items-center flex gap-[8px] [font-weight:700] [line-height:115%]">Most popular 🏆</h2>
                      </a>
                      <a className="NavLink_link__TbASG MultiRowGameSlider_seeAll__5db3f" data-text="See all" href="/categories/popular" target="_self">
                        <p>See all</p>
                      </a>
                    </div>
                    <div className="MultiRowGameSlider_gameCarouselWrapperNavigation__Uuk_t relative">
                      <button className="SliderArrow_slideArrow__cXoHU MultiRowGameSlider_arrow__yiahu SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU MultiRowGameSlider_arrow__yiahu SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <div className="keen-slider MultiRowGameSlider_gameCarouselContainer__0RjmP MultiRowGameSlider_followsGameGrid__DrZqY items-center" style={{ paddingLeft: "0px" }}>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_firstSlide__XUa2n rounded-[8px] flex flex-col gap-[8px]" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(0px, 0px, 0px)" }} id="0">
                          <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu relative [border-radius:var(--radius-card)] [flex-grow:2]">
                            <a className="GameCard_link__t5f9a" href="/game/geometry-arrow">
                              <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Geometry Arrow" loading="eager" decoding="async" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" srcSet="/site-assets/553913841830a4b3.webp 160w, /site-assets/553913841830a4b3.webp 240w, /site-assets/553913841830a4b3.webp 320w, /site-assets/553913841830a4b3.webp 328w, /site-assets/189480e457c88089.webp 492w, /site-assets/fdbf0a728be9ce7e.webp 656w, /site-assets/fdbf0a728be9ce7e.webp 1200w, /site-assets/fdbf0a728be9ce7e.webp 1920w, /site-assets/fdbf0a728be9ce7e.webp 2048w, /site-assets/fdbf0a728be9ce7e.webp 3840w" src="/site-assets/fdbf0a728be9ce7e.webp" />
                              </div>
                              <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Arrow</span>
                                <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                  <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                  <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                </span>
                              </span>
                            </a>
                            <div className="GameCard_labelWr__OUn_u">
                              <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                <span>Hot</span>
                                <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                              </div>
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/geometry-dash-wave-spam">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Geometry Dash Wave Spam" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/2f43793b537164ab.webp 160w, /site-assets/3112ba4bdc9fbab7.webp 240w, /site-assets/c0c1f8455ba75b68.webp 320w, /site-assets/c0c1f8455ba75b68.webp 328w, /site-assets/c0c1f8455ba75b68.webp 492w, /site-assets/c0c1f8455ba75b68.webp 656w, /site-assets/c0c1f8455ba75b68.webp 1200w, /site-assets/c0c1f8455ba75b68.webp 1920w, /site-assets/c0c1f8455ba75b68.webp 2048w, /site-assets/c0c1f8455ba75b68.webp 3840w" src="/site-assets/c0c1f8455ba75b68.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Dash Wave Spam</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/golf-orbit">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Golf Orbit" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/0750e3dc759922f8.webp 160w, /site-assets/db6597ad5b1352bb.webp 240w, /site-assets/10070c0b12c737db.webp 320w, /site-assets/10070c0b12c737db.webp 328w, /site-assets/10070c0b12c737db.webp 492w, /site-assets/10070c0b12c737db.webp 656w, /site-assets/10070c0b12c737db.webp 1200w, /site-assets/10070c0b12c737db.webp 1920w, /site-assets/10070c0b12c737db.webp 2048w, /site-assets/10070c0b12c737db.webp 3840w" src="/site-assets/10070c0b12c737db.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Golf Orbit</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9 items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Top rated</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/e-life-simulator">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="E-Life Simulator" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5d3d9ffdd8b88e8c.webp 160w, /site-assets/30eac5df672c3bbc.webp 240w, /site-assets/42de95fb575f8454.webp 320w, /site-assets/42de95fb575f8454.webp 328w, /site-assets/42de95fb575f8454.webp 492w, /site-assets/42de95fb575f8454.webp 656w, /site-assets/42de95fb575f8454.webp 1200w, /site-assets/42de95fb575f8454.webp 1920w, /site-assets/42de95fb575f8454.webp 2048w, /site-assets/42de95fb575f8454.webp 3840w" src="/site-assets/42de95fb575f8454.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">E-Life Simulator</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/bloxd-io">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Bloxd.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/da0c64403416f865.webp 160w, /site-assets/587861911a707b62.webp 240w, /site-assets/3c38d06c0ed3ac61.webp 320w, /site-assets/3c38d06c0ed3ac61.webp 328w, /site-assets/3c38d06c0ed3ac61.webp 492w, /site-assets/3c38d06c0ed3ac61.webp 656w, /site-assets/3c38d06c0ed3ac61.webp 1200w, /site-assets/3c38d06c0ed3ac61.webp 1920w, /site-assets/3c38d06c0ed3ac61.webp 2048w, /site-assets/3c38d06c0ed3ac61.webp 3840w" src="/site-assets/3c38d06c0ed3ac61.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Bloxd.io</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                        </div>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh rounded-[8px] flex flex-col-reverse gap-[8px]" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(8px, 0px, 0px)" }} id="1">
                          <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu relative [border-radius:var(--radius-card)] [flex-grow:2]">
                            <a className="GameCard_link__t5f9a" href="/game/cluster-rush">
                              <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Cluster Rush" loading="eager" decoding="async" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" srcSet="/site-assets/417ccafa9cfe8644.webp 160w, /site-assets/417ccafa9cfe8644.webp 240w, /site-assets/417ccafa9cfe8644.webp 320w, /site-assets/417ccafa9cfe8644.webp 328w, /site-assets/83025aa124ec5e1e.webp 492w, /site-assets/64a3724903c2c910.webp 656w, /site-assets/64a3724903c2c910.webp 1200w, /site-assets/64a3724903c2c910.webp 1920w, /site-assets/64a3724903c2c910.webp 2048w, /site-assets/64a3724903c2c910.webp 3840w" src="/site-assets/64a3724903c2c910.webp" />
                              </div>
                              <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Cluster Rush</span>
                                <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                  <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                  <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                </span>
                              </span>
                            </a>
                            <div className="GameCard_labelWr__OUn_u" />
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/basketball-stars-2026">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Basketball Stars 2026" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/1fbefe9299b093f3.webp 160w, /site-assets/38f2fe75c664ad22.webp 240w, /site-assets/4153ee4ffdddc215.webp 320w, /site-assets/4153ee4ffdddc215.webp 328w, /site-assets/4153ee4ffdddc215.webp 492w, /site-assets/4153ee4ffdddc215.webp 656w, /site-assets/4153ee4ffdddc215.webp 1200w, /site-assets/4153ee4ffdddc215.webp 1920w, /site-assets/4153ee4ffdddc215.webp 2048w, /site-assets/4153ee4ffdddc215.webp 3840w" src="/site-assets/4153ee4ffdddc215.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Basketball Stars 2026</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/2v2-io">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="2v2.io" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/1368c50064b1d6b7.webp 160w, /site-assets/a22e82f56fbe96f2.webp 240w, /site-assets/bdf110f8623b6111.webp 320w, /site-assets/bdf110f8623b6111.webp 328w, /site-assets/bdf110f8623b6111.webp 492w, /site-assets/bdf110f8623b6111.webp 656w, /site-assets/bdf110f8623b6111.webp 1200w, /site-assets/bdf110f8623b6111.webp 1920w, /site-assets/bdf110f8623b6111.webp 2048w, /site-assets/bdf110f8623b6111.webp 3840w" src="/site-assets/bdf110f8623b6111.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">2v2.io</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Moto X3M Original" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/462da33c7e45fac2.webp 160w, /site-assets/12c63c60d5bcee13.webp 240w, /site-assets/bd99c25a41b0af9b.webp 320w, /site-assets/bd99c25a41b0af9b.webp 328w, /site-assets/bd99c25a41b0af9b.webp 492w, /site-assets/bd99c25a41b0af9b.webp 656w, /site-assets/bd99c25a41b0af9b.webp 1200w, /site-assets/bd99c25a41b0af9b.webp 1920w, /site-assets/bd99c25a41b0af9b.webp 2048w, /site-assets/bd99c25a41b0af9b.webp 3840w" src="/site-assets/bd99c25a41b0af9b.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Moto X3M Original</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/pizza-tower">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Pizza Tower" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/34f25a363b4eea55.webp 160w, /site-assets/767af9162bde1041.webp 240w, /site-assets/96584d04bb290129.webp 320w, /site-assets/96584d04bb290129.webp 328w, /site-assets/96584d04bb290129.webp 492w, /site-assets/96584d04bb290129.webp 656w, /site-assets/96584d04bb290129.webp 1200w, /site-assets/96584d04bb290129.webp 1920w, /site-assets/96584d04bb290129.webp 2048w, /site-assets/96584d04bb290129.webp 3840w" src="/site-assets/96584d04bb290129.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Pizza Tower</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide rounded-[8px] flex flex-col gap-[8px]" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(16px, 0px, 0px)" }} id="2">
                          <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu relative [border-radius:var(--radius-card)] [flex-grow:2]">
                            <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                              <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Traffic Jam 3D" loading="eager" decoding="async" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" srcSet="/site-assets/64fc015bf8d06390.webp 160w, /site-assets/64fc015bf8d06390.webp 240w, /site-assets/64fc015bf8d06390.webp 320w, /site-assets/64fc015bf8d06390.webp 328w, /site-assets/fdf9a45ac8fd07a5.webp 492w, /site-assets/b147c2d8618fe7f9.webp 656w, /site-assets/b147c2d8618fe7f9.webp 1200w, /site-assets/b147c2d8618fe7f9.webp 1920w, /site-assets/b147c2d8618fe7f9.webp 2048w, /site-assets/b147c2d8618fe7f9.webp 3840w" src="/site-assets/b147c2d8618fe7f9.webp" />
                              </div>
                              <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Traffic Jam 3D</span>
                                <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                  <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                  <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                </span>
                              </span>
                            </a>
                            <div className="GameCard_labelWr__OUn_u">
                              <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                <span>Hot</span>
                                <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                              </div>
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/granny">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Granny" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/ddc58eecdde0ca79.webp 240w, /site-assets/6b9b1882cd6674a2.webp 320w, /site-assets/6b9b1882cd6674a2.webp 328w, /site-assets/6b9b1882cd6674a2.webp 492w, /site-assets/6b9b1882cd6674a2.webp 656w, /site-assets/6b9b1882cd6674a2.webp 1200w, /site-assets/6b9b1882cd6674a2.webp 1920w, /site-assets/6b9b1882cd6674a2.webp 2048w, /site-assets/6b9b1882cd6674a2.webp 3840w" src="/site-assets/6b9b1882cd6674a2.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Granny</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/slope">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Slope" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5c0c709c58ff0807.webp 160w, /site-assets/6b554fd92cec1345.webp 240w, /site-assets/1ec039368d4f5bfe.webp 320w, /site-assets/1ec039368d4f5bfe.webp 328w, /site-assets/1ec039368d4f5bfe.webp 492w, /site-assets/1ec039368d4f5bfe.webp 656w, /site-assets/1ec039368d4f5bfe.webp 1200w, /site-assets/1ec039368d4f5bfe.webp 1920w, /site-assets/1ec039368d4f5bfe.webp 2048w, /site-assets/1ec039368d4f5bfe.webp 3840w" src="/site-assets/1ec039368d4f5bfe.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Slope</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/race-survival-arena-king">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Race Survival: Arena King" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w, /site-assets/466900a18a1cbc94.webp 320w, /site-assets/466900a18a1cbc94.webp 328w, /site-assets/466900a18a1cbc94.webp 492w, /site-assets/466900a18a1cbc94.webp 656w, /site-assets/466900a18a1cbc94.webp 1200w, /site-assets/466900a18a1cbc94.webp 1920w, /site-assets/466900a18a1cbc94.webp 2048w, /site-assets/466900a18a1cbc94.webp 3840w" src="/site-assets/466900a18a1cbc94.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Race Survival: Arena King</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                                <div className="GameCardImage_wrapper__7uPLE relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent" } as CSSProperties} alt="Drift Hunters" loading="eager" decoding="async" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w, /site-assets/4e995ef7e64f9d9e.webp 328w, /site-assets/4e995ef7e64f9d9e.webp 492w, /site-assets/4e995ef7e64f9d9e.webp 656w, /site-assets/4e995ef7e64f9d9e.webp 1200w, /site-assets/4e995ef7e64f9d9e.webp 1920w, /site-assets/4e995ef7e64f9d9e.webp 2048w, /site-assets/4e995ef7e64f9d9e.webp 3840w" src="/site-assets/4e995ef7e64f9d9e.webp" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Drift Hunters</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_lastSlide__D7s4a rounded-[8px] flex flex-col-reverse gap-[8px]" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(24px, 0px, 0px)" }} id="3">
                          <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu relative [border-radius:var(--radius-card)] [flex-grow:2]">
                            <a className="GameCard_link__t5f9a" href="/game/veck-io">
                              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/8df313e0cf8d0c1e.webp" srcSet="/site-assets/8df313e0cf8d0c1e.webp 328w, /site-assets/89f5bfb9cb7d2d96.webp 492w, /site-assets/458a19887c34b993.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Veck.io" loading="lazy" decoding="async" />
                              </div>
                              <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Veck.io</span>
                                <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                  <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                  <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                </span>
                              </span>
                            </a>
                            <div className="GameCard_labelWr__OUn_u" />
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/get-yoked">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/080b93c470778100.webp" srcSet="/site-assets/080b93c470778100.webp 160w, /site-assets/bac4b36591dbcbec.webp 240w, /site-assets/90b0b52840ff61dc.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GET YOKED" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">GET YOKED</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/basket-random">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6973cee74450239a.webp" srcSet="/site-assets/6973cee74450239a.webp 160w, /site-assets/88e8646b707acfae.webp 240w, /site-assets/a6d70883673cb03a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Basket Random" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Basket Random</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/run-3">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1badeff19a0fea8e.webp" srcSet="/site-assets/1badeff19a0fea8e.webp 160w, /site-assets/37d330c58691370c.webp 240w, /site-assets/f9002f05a3d55581.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Run 3" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Run 3</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/wacky-flip">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c6a416654eaa0251.webp" srcSet="/site-assets/c6a416654eaa0251.webp 160w, /site-assets/2ee8e80908329346.webp 240w, /site-assets/8e8d9a5c4f060644.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wacky Flip" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Wacky Flip</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide rounded-[8px] flex flex-col gap-[8px]" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(32px, 0px, 0px)" }} id="4">
                          <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu relative [border-radius:var(--radius-card)] [flex-grow:2]">
                            <a className="GameCard_link__t5f9a" href="/game/rocketgoal-io">
                              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/f86bb0446cc80752.webp" srcSet="/site-assets/f86bb0446cc80752.webp 328w, /site-assets/61c0a255aa26476b.webp 492w, /site-assets/f9b6c0fad29e92c1.webp 656w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="RocketGoal.io" loading="lazy" decoding="async" />
                              </div>
                              <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">RocketGoal.io</span>
                                <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                  <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                  <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                </span>
                              </span>
                            </a>
                            <div className="GameCard_labelWr__OUn_u" />
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/08f4931b2d679e49.webp" srcSet="/site-assets/08f4931b2d679e49.webp 160w, /site-assets/0242418a5be8d289.webp 240w, /site-assets/cdc9af759ce76a5c.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Five Nights at Freddy's</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/traffic-road">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/875c4676a8467d1e.webp" srcSet="/site-assets/875c4676a8467d1e.webp 160w, /site-assets/7a1960cba1966032.webp 240w, /site-assets/e1f81b317c963a45.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Road" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Traffic Road</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/the-bodyguard">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ec5b84ac4ecdd899.webp" srcSet="/site-assets/ec5b84ac4ecdd899.webp 160w, /site-assets/0f3db675290b027a.webp 240w, /site-assets/02cabc4e1fdf04b7.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="The Bodyguard" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">The Bodyguard</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/galaxy-clicker">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/741b35d4b6e03e20.webp" srcSet="/site-assets/741b35d4b6e03e20.webp 160w, /site-assets/0c9064fcc5b74ce6.webp 240w, /site-assets/451c27db18071813.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Galaxy Clicker" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Galaxy Clicker</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u">
                                <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                  <span>Hot</span>
                                  <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh rounded-[8px] flex flex-col-reverse gap-[8px]" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(40px, 0px, 0px)" }} id="5">
                          <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu relative [border-radius:var(--radius-card)] [flex-grow:2]">
                            <a className="GameCard_link__t5f9a" href="/game/a-shedletsky-pov">
                              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/3e2a5078c4cd64a9.webp" srcSet="/site-assets/3e2a5078c4cd64a9.webp 328w, /site-assets/8f9664ee693ceabb.webp 492w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
                              </div>
                              <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">A Shedletsky POV</span>
                                <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                  <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                  <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                </span>
                              </span>
                            </a>
                            <div className="GameCard_labelWr__OUn_u" />
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/geometry-dash-world">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1baa104c89b1fa8f.webp" srcSet="/site-assets/1baa104c89b1fa8f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Geometry Dash World" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Dash World</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/friday-night-funkin">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/2209fbd7bd305132.webp" srcSet="/site-assets/2209fbd7bd305132.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Friday Night Funkin'" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Friday Night Funkin'</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/melon-playground">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/64583bf26b6f3abb.webp" srcSet="/site-assets/64583bf26b6f3abb.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Melon Playground" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Melon Playground</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.0</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/deadly-descent">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/cd857328af51631a.webp" srcSet="/site-assets/cd857328af51631a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Deadly Descent" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Deadly Descent</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                        </div>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide rounded-[8px] flex flex-col gap-[8px]" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(48px, 0px, 0px)" }} id="6">
                          <div className="GameCard_container__UNh_d MultiRowSlide_largeCard__y6_vp GameCard_large__Ia2xu relative [border-radius:var(--radius-card)] [flex-grow:2]">
                            <a className="GameCard_link__t5f9a" href="/game/deer-adventure">
                              <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5b3fb5ab9efdd1ca.webp" srcSet="/site-assets/5b3fb5ab9efdd1ca.webp 328w" sizes="(min-width: 1920px) 410px, (min-width: 1025px) 328px, 340px" alt="Deer Adventure" loading="lazy" decoding="async" />
                              </div>
                              <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Deer Adventure</span>
                                <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                  <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                  <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                </span>
                              </span>
                            </a>
                            <div className="GameCard_labelWr__OUn_u" />
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/stunt-multiplayer-arena">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1ae159532a2c5707.webp" srcSet="/site-assets/1ae159532a2c5707.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Stunt Multiplayer Arena" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Stunt Multiplayer Arena</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/football-bros">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/9605e548983b34dc.webp" srcSet="/site-assets/9605e548983b34dc.webp 160w, /site-assets/f45065ddc756ad85.webp 240w, /site-assets/5af98c28f1027331.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Football Bros" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Football Bros</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                          <div className="MultiRowSlide_cardsContainer__IaZxv items-stretch flex grow gap-[8px]">
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys-2">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/323be2eb83d31573.webp" srcSet="/site-assets/323be2eb83d31573.webp 160w, /site-assets/8c7dcf3d0979567e.webp 240w, /site-assets/bc25d77cc8b77312.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's 2" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Five Nights at Freddy's 2</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                            <div className="GameCard_container__UNh_d MultiRowSlide_card__zA2Ju relative [border-radius:var(--radius-card)]">
                              <a className="GameCard_link__t5f9a" href="/game/smash-karts">
                                <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                  <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/d2d643231c4b501c.webp" srcSet="/site-assets/d2d643231c4b501c.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Smash Karts" loading="lazy" decoding="async" />
                                </div>
                                <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                  <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Smash Karts</span>
                                  <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                    <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">.IO</span>
                                    <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                  </span>
                                </span>
                              </a>
                              <div className="GameCard_labelWr__OUn_u" />
                            </div>
                          </div>
                        </div>
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_hidden__Pztd2 rounded-[8px] flex flex-col-reverse gap-[8px]" style={{ transform: "translate3d(56px, 0px, 0px)", minWidth: "341.512px", maxWidth: "341.512px" }} id="7" />
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1 rounded-[8px] flex flex-col gap-[8px]" style={{ transform: "translate3d(64px, 0px, 0px)", minWidth: "341.512px", maxWidth: "341.512px" }} id="8" />
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1 rounded-[8px] flex flex-col-reverse gap-[8px]" style={{ transform: "translate3d(72px, 0px, 0px)", minWidth: "341.512px", maxWidth: "341.512px" }} id="9" />
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1 rounded-[8px] flex flex-col gap-[8px]" style={{ transform: "translate3d(80px, 0px, 0px)", minWidth: "341.512px", maxWidth: "341.512px" }} id="10" />
                        <div className="MultiRowSlide_container__v8IW1 keen-slider__slide MultiRowSlide_even__B3dmh MultiRowSlide_hidden__Pztd2 MultiRowSlide_emptyPage__Tifg1 rounded-[8px] flex flex-col-reverse gap-[8px]" style={{ transform: "translate3d(88px, 0px, 0px)", minWidth: "341.512px", maxWidth: "341.512px" }} id="11" />
                        <div className="MultiRowGameSlider_seeAllBtn__vcNu_ keen-slider__slide items-center flex justify-center" style={{ minWidth: "341.512px", maxWidth: "341.512px", transform: "translate3d(96px, 0px, 0px)" }}>
                          <a className="NavLink_link__TbASG MultiRowGameSlider_link__FLlT3" aria-label="See all" data-text="See all" href="/categories/popular" target="_self">
                            <button className="Buttons_button__W2cCA Buttons_rounded__WNp8y items-center flex justify-center [cursor:pointer] [font-size:18px] [font-weight:700]" type="button">
                              <p className="">See all</p>
                            </button>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Action games" data-text="Action games" href="/categories/action" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Action games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/action" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/house-of-hazards">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ca19cf8ae305be1c.webp" srcSet="/site-assets/ca19cf8ae305be1c.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="House of Hazards" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">House of Hazards</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/cluster-rush">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1040e2942c78c9ab.webp" srcSet="/site-assets/1040e2942c78c9ab.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Cluster Rush" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Cluster Rush</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/ragdoll-hit-stickman">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/714dec7f4321d548.webp" srcSet="/site-assets/714dec7f4321d548.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Ragdoll Hit Stickman" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Ragdoll Hit Stickman</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/iron-towers-alliance">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6b9a65c575eb00d0.webp" srcSet="/site-assets/6b9a65c575eb00d0.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Iron Towers Alliance" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Iron Towers Alliance</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 7.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/battlefeel">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/af6cfccd1c994559.webp" srcSet="/site-assets/af6cfccd1c994559.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Battlefeel" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Battlefeel</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys-sister-location">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/915720e83356db2a.webp" srcSet="/site-assets/915720e83356db2a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's: Sister Location" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Five Nights at Freddy's: Sister Location</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/pizza-tower">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/34f25a363b4eea55.webp" srcSet="/site-assets/34f25a363b4eea55.webp 160w, /site-assets/767af9162bde1041.webp 240w, /site-assets/96584d04bb290129.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Pizza Tower" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Pizza Tower</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/obby-world-squid-escape">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/733debdec1e34678.webp" srcSet="/site-assets/733debdec1e34678.webp 160w, /site-assets/492ab884248f27e0.webp 240w, /site-assets/d4a158e44e7ae37d.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Obby World: Squid Escape" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Obby World: Squid Escape</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.8</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/323be2eb83d31573.webp" srcSet="/site-assets/323be2eb83d31573.webp 160w, /site-assets/8c7dcf3d0979567e.webp 240w, /site-assets/bc25d77cc8b77312.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's 2" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Five Nights at Freddy's 2</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/snow-rider-3d">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/b0516137ded5bb09.webp" srcSet="/site-assets/b0516137ded5bb09.webp 160w, /site-assets/19750d93cb7f3544.webp 240w, /site-assets/e0f78dc65e07cf9b.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Snow Rider 3D" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Snow Rider 3D</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/run-3">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1badeff19a0fea8e.webp" srcSet="/site-assets/1badeff19a0fea8e.webp 160w, /site-assets/37d330c58691370c.webp 240w, /site-assets/f9002f05a3d55581.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Run 3" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Run 3</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/five-nights-at-freddys">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/08f4931b2d679e49.webp" srcSet="/site-assets/08f4931b2d679e49.webp 160w, /site-assets/0242418a5be8d289.webp 240w, /site-assets/cdc9af759ce76a5c.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Five Nights at Freddy's" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Five Nights at Freddy's</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Action</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Action games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Action games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Adventure games" data-text="Adventure games" href="/categories/adventure" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Adventure games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/adventure" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/e-life-simulator">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5d3d9ffdd8b88e8c.webp" srcSet="/site-assets/5d3d9ffdd8b88e8c.webp 160w, /site-assets/30eac5df672c3bbc.webp 240w, /site-assets/42de95fb575f8454.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="E-Life Simulator" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">E-Life Simulator</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/egg">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/865c7a1f22f80071.webp" srcSet="/site-assets/865c7a1f22f80071.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Egg" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Egg</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/candy-killers">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/4322b96e84ae5f53.webp" srcSet="/site-assets/4322b96e84ae5f53.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Candy Killers" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Candy Killers</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/deer-adventure">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/9cf0f8873058d8cf.webp" srcSet="/site-assets/9cf0f8873058d8cf.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Deer Adventure" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Deer Adventure</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/stickman-challenge-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1f7efd5abedf5706.webp" srcSet="/site-assets/1f7efd5abedf5706.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Stickman Challenge 2" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Stickman Challenge 2</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/the-man-from-the-window">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c7ab1165d26dde61.webp" srcSet="/site-assets/c7ab1165d26dde61.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="The Man from the Window" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">The Man from the Window</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/barry-prison-parkour-escape">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1202142eb9159cc4.webp" srcSet="/site-assets/1202142eb9159cc4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Barry Prison: Parkour Escape!" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Barry Prison: Parkour Escape!</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.9</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/biblox-online">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/eceed393b24db85d.webp" srcSet="/site-assets/eceed393b24db85d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Biblox Online" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Biblox Online</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/stealing-the-diamond">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c7d71f164ef842d5.webp" srcSet="/site-assets/c7d71f164ef842d5.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Stealing the Diamond" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Stealing the Diamond</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/baldis-basics">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ddb00c42ceb0a2eb.webp" srcSet="/site-assets/ddb00c42ceb0a2eb.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Baldi's Basics" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Baldi's Basics</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.1</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/infiltrating-the-airship">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/a958a91c3d6c7dcb.webp" srcSet="/site-assets/a958a91c3d6c7dcb.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Infiltrating the Airship" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Infiltrating the Airship</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9 items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Top rated</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/granny">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/90dcd3db80695c06.webp" srcSet="/site-assets/90dcd3db80695c06.webp 160w, /site-assets/ddc58eecdde0ca79.webp 240w, /site-assets/6b9b1882cd6674a2.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Granny" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Granny</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Adventure</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Adventure games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Adventure games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Arcade games" data-text="Arcade games" href="/categories/arcade" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Arcade games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/arcade" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/geometry-arrow">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/b4f1aef3f8f02128.webp" srcSet="/site-assets/b4f1aef3f8f02128.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Geometry Arrow" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Arrow</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/geometry-dash-wave-spam">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/2f43793b537164ab.webp" srcSet="/site-assets/2f43793b537164ab.webp 160w, /site-assets/3112ba4bdc9fbab7.webp 240w, /site-assets/c0c1f8455ba75b68.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Geometry Dash Wave Spam" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Dash Wave Spam</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/flappy-dunk">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/4ba8639495a06f2f.webp" srcSet="/site-assets/4ba8639495a06f2f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Flappy Dunk" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Flappy Dunk</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/curve-rush">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ffaad427c6408434.webp" srcSet="/site-assets/ffaad427c6408434.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Curve Rush" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Curve Rush</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/pokerogue">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5bd0f8ecd9ce2297.webp" srcSet="/site-assets/5bd0f8ecd9ce2297.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="PokeRogue" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">PokeRogue</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/geometry-dash-world">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1baa104c89b1fa8f.webp" srcSet="/site-assets/1baa104c89b1fa8f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Geometry Dash World" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Dash World</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/love-tester">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/4b826d803ef10b91.webp" srcSet="/site-assets/4b826d803ef10b91.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Love Tester" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Love Tester</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/tennis">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/08a46f7f6809cae2.webp" srcSet="/site-assets/08a46f7f6809cae2.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Tennis" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Tennis</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/wave-dash">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/0fcd7caae533ce74.webp" srcSet="/site-assets/0fcd7caae533ce74.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wave Dash" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Wave Dash</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/geometry-dash-meltdown">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/8f45e50d590e658d.webp" srcSet="/site-assets/8f45e50d590e658d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Geometry Dash Meltdown" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Dash Meltdown</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/bad-time-simulator">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/4f4bac230d8cc438.webp" srcSet="/site-assets/4f4bac230d8cc438.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Bad Time Simulator" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Bad Time Simulator</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/slope">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5c0c709c58ff0807.webp" srcSet="/site-assets/5c0c709c58ff0807.webp 160w, /site-assets/6b554fd92cec1345.webp 240w, /site-assets/1ec039368d4f5bfe.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Slope" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Slope</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Arcade</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Arcade games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Arcade games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Beauty games" data-text="Beauty games" href="/categories/beauty" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Beauty games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/beauty" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/dress-to-impress">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/d1847f6a54617cc9.webp" srcSet="/site-assets/d1847f6a54617cc9.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Dress To Impress" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Dress To Impress</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.1</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/superstar-family-dress-up-game">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/0bef5e51c5e29dd3.webp" srcSet="/site-assets/0bef5e51c5e29dd3.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Superstar Family Dress Up Game" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Superstar Family Dress Up Game</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/avatar-world-online">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1d0aa786fb1703c2.webp" srcSet="/site-assets/1d0aa786fb1703c2.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Avatar World Online" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Avatar World Online</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.9</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/santa-haircut">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/f70a55c37bfc61a3.webp" srcSet="/site-assets/f70a55c37bfc61a3.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Santa Haircut" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Santa Haircut</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/slime-maker">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/a44ab2d96b1cda76.webp" srcSet="/site-assets/a44ab2d96b1cda76.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Slime Maker" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Slime Maker</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/k-pop-hunter-halloween-fashion">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/985530e78294f053.webp" srcSet="/site-assets/985530e78294f053.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="K-Pop Hunter Halloween Fashion" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">K-Pop Hunter Halloween Fashion</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.1</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/idol-livestream-doll-dress-up">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/bd5e06bb566a7f4f.webp" srcSet="/site-assets/bd5e06bb566a7f4f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Idol Livestream: Doll Dress Up" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Idol Livestream: Doll Dress Up</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9 items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Top rated</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/blondy-extra">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/3cb7422e3163a6e0.webp" srcSet="/site-assets/3cb7422e3163a6e0.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Blondy Extra" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Blondy Extra</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.9</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/anime-couple-avatar-maker">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/2783f17386ca800a.webp" srcSet="/site-assets/2783f17386ca800a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Anime Couple: Avatar Maker" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Anime Couple: Avatar Maker</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/fashion-challenge-catwalk-run">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/909924d5fd6d848c.webp" srcSet="/site-assets/909924d5fd6d848c.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fashion Challenge: Catwalk Run" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Fashion Challenge: Catwalk Run</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.9</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/black-friday-mystery-sale">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ba563dd196e34796.webp" srcSet="/site-assets/ba563dd196e34796.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Black Friday Mystery Sale" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Black Friday Mystery Sale</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 7.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/fashion-fiesta">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6b2137a9d95697f1.webp" srcSet="/site-assets/6b2137a9d95697f1.webp 160w, /site-assets/2d77c4656f81c27b.webp 240w, /site-assets/d0f8484fdf0966b9.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Fashion Fiesta" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Fashion Fiesta</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Beauty</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Beauty games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Beauty games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Casual games" data-text="Casual games" href="/categories/casual" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Casual games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/casual" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/we-become-what-we-behold">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6ac9f39f8bd83253.webp" srcSet="/site-assets/6ac9f39f8bd83253.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="We Become What We Behold" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">We Become What We Behold</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.8</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/friday-night-funkin">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/2209fbd7bd305132.webp" srcSet="/site-assets/2209fbd7bd305132.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Friday Night Funkin'" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Friday Night Funkin'</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/pvz-fusion-cheats">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1600b4338a304ae0.webp" srcSet="/site-assets/1600b4338a304ae0.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="PVZ Fusion Cheats" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">PVZ Fusion Cheats</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/little-chef">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6a5276457416288d.webp" srcSet="/site-assets/6a5276457416288d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Little Chef" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Little Chef</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/death-note-type">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/851a26daf8c3cc41.webp" srcSet="/site-assets/851a26daf8c3cc41.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Death Note Type" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Death Note Type</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/melon-playground">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/64583bf26b6f3abb.webp" srcSet="/site-assets/64583bf26b6f3abb.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Melon Playground" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Melon Playground</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/geometry-dash">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/0ac56279eb180296.webp" srcSet="/site-assets/0ac56279eb180296.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Geometry Dash" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Geometry Dash</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/fnf-vs-sonic-exe-2-5-3-0">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/16bb70a418e4dac8.webp" srcSet="/site-assets/16bb70a418e4dac8.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF: Vs Sonic.EXE 2.5 / 3.0" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">FNF: Vs Sonic.EXE 2.5 / 3.0</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/fnf-vs-nonsense">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/525efc70e0cb6c62.webp" srcSet="/site-assets/525efc70e0cb6c62.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FNF vs Nonsense" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">FNF vs Nonsense</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/sprunki">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/3de9358014ea9a3b.webp" srcSet="/site-assets/3de9358014ea9a3b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Sprunki" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Sprunki</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/paint-or-hunt">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/84d9f891ee7b7fb9.webp" srcSet="/site-assets/84d9f891ee7b7fb9.webp 160w, /site-assets/e16f20efdd3bab62.webp 240w, /site-assets/50558b699c2d6564.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Paint or Hunt" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Paint or Hunt</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/a-shedletsky-pov">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ea1fa5736bd44e70.webp" srcSet="/site-assets/ea1fa5736bd44e70.webp 160w, /site-assets/c7f000862bc141d1.webp 240w, /site-assets/5de54ba0ab266e90.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="A Shedletsky POV" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">A Shedletsky POV</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Casual</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Casual games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Casual games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Clicker games" data-text="Clicker games" href="/categories/clicker" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Clicker games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/clicker" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/planet-clicker-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/4f105a7f22efed7f.webp" srcSet="/site-assets/4f105a7f22efed7f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Planet Clicker 2" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Planet Clicker 2</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/obby-1-digging-power-per-click">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5337198f9b357927.webp" srcSet="/site-assets/5337198f9b357927.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Obby: +1 Digging Power per Click" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Obby: +1 Digging Power per Click</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/roblox-clicker">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/7d277ebbc5773d0e.webp" srcSet="/site-assets/7d277ebbc5773d0e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Roblox Clicker" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Roblox Clicker</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/bloodmoney-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/e44ca08f1e7e5872.webp" srcSet="/site-assets/e44ca08f1e7e5872.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="BLOODMONEY 2" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">BLOODMONEY 2</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/gamblers-table">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/7167d87f6c288b6d.webp" srcSet="/site-assets/7167d87f6c288b6d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Gamblers Table" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Gamblers Table</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/scritchy-scratchy">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/32b2f31c13de5d80.webp" srcSet="/site-assets/32b2f31c13de5d80.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Scritchy Scratchy" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Scritchy Scratchy</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/whopper-clicker">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/e5dd08d7cb596d85.webp" srcSet="/site-assets/e5dd08d7cb596d85.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Whopper Clicker" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Whopper Clicker</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/galaxy-clicker">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/741b35d4b6e03e20.webp" srcSet="/site-assets/741b35d4b6e03e20.webp 160w, /site-assets/0c9064fcc5b74ce6.webp 240w, /site-assets/451c27db18071813.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Galaxy Clicker" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Galaxy Clicker</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/bloodmoney">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/601968e4320bf0a6.webp" srcSet="/site-assets/601968e4320bf0a6.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="BLOODMONEY!" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">BLOODMONEY!</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.9</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/idle-breakout">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/2c3cc0ea8b568a13.webp" srcSet="/site-assets/2c3cc0ea8b568a13.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Idle Breakout" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Idle Breakout</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.8</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9 items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Top rated</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/chill-guy-clicker">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/a98b033aa34a0a98.webp" srcSet="/site-assets/a98b033aa34a0a98.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Chill Guy Clicker" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Chill Guy Clicker</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/capybara-clicker">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/379ad2946870edae.webp" srcSet="/site-assets/379ad2946870edae.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Capybara Clicker" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Capybara Clicker</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Clicker</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Clicker games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Clicker games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Driving games" data-text="Driving games" href="/categories/driving" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Driving games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/driving" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/stunt-multiplayer-arena">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1ae159532a2c5707.webp" srcSet="/site-assets/1ae159532a2c5707.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Stunt Multiplayer Arena" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Stunt Multiplayer Arena</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/moto-racing-club">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/23ad2a2fd3318f3c.webp" srcSet="/site-assets/23ad2a2fd3318f3c.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Moto Racing Club" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Moto Racing Club</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/traffic-road">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/875c4676a8467d1e.webp" srcSet="/site-assets/875c4676a8467d1e.webp 160w, /site-assets/7a1960cba1966032.webp 240w, /site-assets/e1f81b317c963a45.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Road" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Traffic Road</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/hotgear">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/71657ece28fe0865.webp" srcSet="/site-assets/71657ece28fe0865.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="HOTGEAR" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">HOTGEAR</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/escape-road-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1960704be745f0a1.webp" srcSet="/site-assets/1960704be745f0a1.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Escape Road 2" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Escape Road 2</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/online-car-destruction-simulator-3d">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/e581b2c36a70f590.webp" srcSet="/site-assets/e581b2c36a70f590.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Online Car Destruction Simulator 3D" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Online Car Destruction Simulator 3D</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/moto-traffic-rider">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/8efafd5493b40661.webp" srcSet="/site-assets/8efafd5493b40661.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Moto Traffic Rider" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Moto Traffic Rider</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/deadly-descent">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/cd857328af51631a.webp" srcSet="/site-assets/cd857328af51631a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Deadly Descent" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Deadly Descent</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/race-survival-arena-king">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/b7b4560eb291e8de.webp" srcSet="/site-assets/b7b4560eb291e8de.webp 160w, /site-assets/2bcbfb2fac3969a3.webp 240w, /site-assets/466900a18a1cbc94.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Race Survival: Arena King" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Race Survival: Arena King</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/traffic-jam-3d">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/f23fa18a9fac69a4.webp" srcSet="/site-assets/f23fa18a9fac69a4.webp 160w, /site-assets/6847cd9948aad594.webp 240w, /site-assets/a73c22a4ca3d083a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Traffic Jam 3D" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Traffic Jam 3D</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/drift-hunters">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5a2922ea540b0599.webp" srcSet="/site-assets/5a2922ea540b0599.webp 160w, /site-assets/c792c192809ba40d.webp 240w, /site-assets/4e995ef7e64f9d9e.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Drift Hunters" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Drift Hunters</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/moto-x3m-original">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/462da33c7e45fac2.webp" srcSet="/site-assets/462da33c7e45fac2.webp 160w, /site-assets/12c63c60d5bcee13.webp 240w, /site-assets/bd99c25a41b0af9b.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Moto X3M Original" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Moto X3M Original</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Driving</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Driving games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Driving games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Puzzle games" data-text="Puzzle games" href="/categories/puzzle" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Puzzle games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/puzzle" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/exhibit-of-sorrows">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/e1d20ef7aa851fed.webp" srcSet="/site-assets/e1d20ef7aa851fed.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Exhibit of Sorrows" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Exhibit of Sorrows</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/the-visitor">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/668ed315cb8a8d8a.webp" srcSet="/site-assets/668ed315cb8a8d8a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="The Visitor" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">The Visitor</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/tomb-of-the-mask">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/734fed416445a23f.webp" srcSet="/site-assets/734fed416445a23f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Tomb Of The Mask" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Tomb Of The Mask</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9 items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Top rated</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/mega-crunch">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ebf09c2ce6743e82.webp" srcSet="/site-assets/ebf09c2ce6743e82.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mega Crunch" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Mega Crunch</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/arrow-sand-puzzle">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/fcfb37e4839ce557.webp" srcSet="/site-assets/fcfb37e4839ce557.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Arrow Sand Puzzle" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Arrow Sand Puzzle</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/numicolor">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5c84ec7d508e6ea4.webp" srcSet="/site-assets/5c84ec7d508e6ea4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Numicolor" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Numicolor</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/spellie">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/3f43413139f73e16.webp" srcSet="/site-assets/3f43413139f73e16.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Spellie" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Spellie</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/park-fever">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/76f87c92e788d440.webp" srcSet="/site-assets/76f87c92e788d440.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Park Fever" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Park Fever</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/sand-sort-color-puzzle-game">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/8b09bfb43d60816f.webp" srcSet="/site-assets/8b09bfb43d60816f.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Sand Sort: Color Puzzle Game" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Sand Sort: Color Puzzle Game</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/captchaware">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ee6a3222abfee480.webp" srcSet="/site-assets/ee6a3222abfee480.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="CaptchaWare" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">CaptchaWare</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.9</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/demon-bluff">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c9f1b9619b4653f4.webp" srcSet="/site-assets/c9f1b9619b4653f4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Demon Bluff" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Demon Bluff</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/chess-2d">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6f6e137ecb3023ac.webp" srcSet="/site-assets/6f6e137ecb3023ac.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Chess 2D" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Chess 2D</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Puzzle</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Puzzle games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Puzzle games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Shooting games" data-text="Shooting games" href="/categories/shooting" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Shooting games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/shooting" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/commando-force-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/faa22311ba3cf558.webp" srcSet="/site-assets/faa22311ba3cf558.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Commando Force 2" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Commando Force 2</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/superhot">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/58e67d174be92938.webp" srcSet="/site-assets/58e67d174be92938.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="SUPERHOT" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">SUPERHOT</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/gunspin">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/8b57230dce31ecd0.webp" srcSet="/site-assets/8b57230dce31ecd0.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GunSpin" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">GunSpin</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/cryzen-io">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/73cdaf0c81cf17b7.webp" srcSet="/site-assets/73cdaf0c81cf17b7.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Cryzen.io" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Cryzen.io</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/fragen">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/d459accaf7db290d.webp" srcSet="/site-assets/d459accaf7db290d.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="FRAGEN" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">FRAGEN</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/mazean">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/324bc078cfe49137.webp" srcSet="/site-assets/324bc078cfe49137.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Mazean" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Mazean</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/rivals-fps-online-shooter">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/edeac98b7d2495a6.webp" srcSet="/site-assets/edeac98b7d2495a6.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="RIVALS FPS: Online Shooter" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">RIVALS FPS: Online Shooter</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/hellcopter">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/86848bfe10e0d738.webp" srcSet="/site-assets/86848bfe10e0d738.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="HellCopter" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">HellCopter</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/ninja-hands">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/d218058dfb3455fc.webp" srcSet="/site-assets/d218058dfb3455fc.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Ninja Hands" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Ninja Hands</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/stick-duel-medieval-wars">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/aaafd446b2fa94d4.webp" srcSet="/site-assets/aaafd446b2fa94d4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Stick Duel: Medieval Wars" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Stick Duel: Medieval Wars</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/weapon-upgrade">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/cb1d87667c56de34.webp" srcSet="/site-assets/cb1d87667c56de34.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Weapon Upgrade" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Weapon Upgrade</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 10.0</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/plants-vs-zombie-hybrid-story-mod">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/ecc835313a8e907e.webp" srcSet="/site-assets/ecc835313a8e907e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Plants Vs Zombie Hybrid Story Mod" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Plants Vs Zombie Hybrid Story Mod</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Shooting</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.4</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Shooting games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Shooting games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={"relative [contain-intrinsic-size:auto_156px] [content-visibility:auto] [&:hover]:[z-index:1]"}>
                    <div className="SmallSlider_controls__2_oBO items-center flex justify-between">
                      <a className="NavLink_link__TbASG" aria-label="Sports games" data-text="Sports games" href="/categories/sports" target="_self">
                        <h2 className="SmallSlider_smallSliderTitle___BCCK items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:520px)]:max-w-[200px] [@media(max-width:520px)]:relative">Sports games</h2>
                      </a>
                      <div className="gap-x-[8px] flex">
                        <a className="NavLink_link__TbASG SmallSlider_seeAll__o8euD" data-text="See all" href="/categories/sports" target="_self">
                          <p>See all</p>
                        </a>
                      </div>
                    </div>
                    <div className="GameShelf_frame__cVbyO GameShelf_pageable___1VhK relative select-none [touch-action:pan-y]">
                      <div className="[overflow:clip_visible]">
                        <div className="GameShelf_track__OF0yf flex [gap:var(--shelf-gap)]">
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]">
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/basketball-stars-2026">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/1fbefe9299b093f3.webp" srcSet="/site-assets/1fbefe9299b093f3.webp 160w, /site-assets/38f2fe75c664ad22.webp 240w, /site-assets/4153ee4ffdddc215.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Basketball Stars 2026" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Basketball Stars 2026</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/baseball-bros">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/587bdcc6d7a2c881.webp" srcSet="/site-assets/587bdcc6d7a2c881.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Baseball Bros" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Baseball Bros</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.6</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/golf-orbit">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/0750e3dc759922f8.webp" srcSet="/site-assets/0750e3dc759922f8.webp 160w, /site-assets/db6597ad5b1352bb.webp 240w, /site-assets/10070c0b12c737db.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Golf Orbit" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Golf Orbit</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.7</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_topRated___IyA9 items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Top rated</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/537f35a1c85e96b7-376c9a6c6c2bee13076ee5dabdefc2f9.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/hotfoot-baseball">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/02bb20a06e69257e.webp" srcSet="/site-assets/02bb20a06e69257e.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Hotfoot Baseball" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Hotfoot Baseball</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 8.9</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/basketbros">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/5fc5394fe72649aa.webp" srcSet="/site-assets/5fc5394fe72649aa.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="BasketBros" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">BasketBros</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/penalty-shooters-2">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/e0b23c41b4dd647a.webp" srcSet="/site-assets/e0b23c41b4dd647a.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Penalty Shooters 2" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Penalty Shooters 2</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/touchdown-rush">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/4e52b9a72405916b.webp" srcSet="/site-assets/4e52b9a72405916b.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Touchdown Rush" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Touchdown Rush</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/oil-wrestling">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c9f505e555b5ab61.webp" srcSet="/site-assets/c9f505e555b5ab61.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Oil Wrestling" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Oil Wrestling</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.2</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/flip-duel">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/75961090d6c654f4.webp" srcSet="/site-assets/75961090d6c654f4.webp 160w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Flip Duel" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Flip Duel</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.3</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/wacky-flip">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/c6a416654eaa0251.webp" srcSet="/site-assets/c6a416654eaa0251.webp 160w, /site-assets/2ee8e80908329346.webp 240w, /site-assets/8e8d9a5c4f060644.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Wacky Flip" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Wacky Flip</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u">
                                  <div className="GameLabel_container__7wCqH GameLabel_hot__JIc_U items-center flex not-italic gap-[4px] uppercase [border-radius:24px_32px_32px_4px] [font-size:12px] [font-weight:900] [letter-spacing:0.3px]">
                                    <span>Hot</span>
                                    <img className="GameLabel_badge___4_4M left-[-2px] max-h-[12px] max-w-[12px] min-h-[12px] min-w-[12px] relative [top:1px]" style={{ color: "transparent" }} alt="" aria-hidden="true" loading="eager" width="12" height="12" decoding="async" src="/site-assets/97a7a0f773aab0a6-65f4d390f28067c33cc93f47cb3b47c4.png" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/basket-random">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/6973cee74450239a.webp" srcSet="/site-assets/6973cee74450239a.webp 160w, /site-assets/88e8646b707acfae.webp 240w, /site-assets/a6d70883673cb03a.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="Basket Random" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">Basket Random</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameCard_container__UNh_d relative [border-radius:var(--radius-card)]">
                                <a className="GameCard_link__t5f9a" href="/game/get-yoked">
                                  <div className="GameCardImage_wrapper__7uPLE GameCardImage_placeholder__L9DhQ relative [border-radius:var(--radius-card)] [overflow:hidden]">
                                    <img className="GameCardImage_img__K1EcA object-cover absolute [inset:0px] [object-position:center_center]" src="/site-assets/080b93c470778100.webp" srcSet="/site-assets/080b93c470778100.webp 160w, /site-assets/bac4b36591dbcbec.webp 240w, /site-assets/90b0b52840ff61dc.webp 320w" sizes="(min-width: 1920px) 205px, (min-width: 1025px) 160px, 172px" alt="GET YOKED" loading="lazy" decoding="async" />
                                  </div>
                                  <span className="GameCard_caption__INET4 flex flex-col pointer-events-none absolute [border-radius:0_0_var(--radius-card)_var(--radius-card)] [bottom:0px] [left:0px] [right:0px] [z-index:2] [@media(hover:hover)]:[text-shadow:rgba(0,0,0,0.55)_0px_1px_3px]" aria-hidden="true">
                                    <span className="GameCard_captionTitle___nJvZ text-ellipsis whitespace-nowrap [font-weight:700] [line-height:1.25] [overflow:hidden]">GET YOKED</span>
                                    <span className="GameCard_captionMeta__l2xyE items-center gap-[6px] [font-weight:700] [line-height:1] [min-width:0px]">
                                      <span className="GameCard_captionChip__ZChBh text-ellipsis whitespace-nowrap [border-radius:var(--radius-pill)] [min-width:0px] [overflow:hidden]">Sports</span>
                                      <span className="whitespace-nowrap [flex-shrink:0]">★ 9.5</span>
                                    </span>
                                  </span>
                                </a>
                                <div className="GameCard_labelWr__OUn_u" />
                              </div>
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                            <div className={"GameShelf_slot__8d5P4 relative [min-width:0px] [&:hover]:[z-index:2]"}>
                              <div className="GameShelf_placeholder__1cX5X aspect-[16/9.6] [border-radius:var(--radius-card)]" />
                            </div>
                          </div>
                          <div className="GameShelf_grid__al7G4 grid flex-[0_0_100%] [gap:var(--shelf-gap,8px)] [grid-template-columns:repeat(var(--shelf-columns),minmax(0,1fr))]" aria-hidden="true" inert />
                        </div>
                      </div>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_hidden__Xw93v SliderArrow_prevBtn__bJd18 items-center justify-center min-w-[42px] [z-index:14]" aria-label="Previous games: Sports games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <button className="SliderArrow_slideArrow__cXoHU GameShelf_arrow__4ZYWW SliderArrow_nextBtn__nmad_ items-center justify-center min-w-[42px] [z-index:14]" aria-label="Next games: Sports games">
                        <svg width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.375 5.25 8.625 12l6.75 6.75" stroke="#8B56F0" strokeWidth="2.461" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="TagCarousel_container__Ms7IB min-h-[152px] relative [contain-intrinsic-size:auto_152px] [content-visibility:auto]">
                  <div className="TagCarousel_controls__1rNDq items-center flex justify-between">
                    <a className="NavLink_link__TbASG" aria-label="Tags" data-text="Tags" href="/tags" target="_self">
                      <h2 className="TagCarousel_sliderTitle__CnRos items-center flex gap-[8px] [font-weight:700] [line-height:115%] [@media(max-width:375px)]:relative">Tags</h2>
                    </a>
                    <div className="gap-x-[8px] flex">
                      <a className="NavLink_link__TbASG TagCarousel_seeAll__MXuAU" data-text="See all" href="/tags" target="_self">
                        <p>See all</p>
                      </a>
                    </div>
                  </div>
                  <div className="TagCarousel_tagsContainer__qwAK4 whitespace-nowrap [overflow:auto_hidden]">
                    <div className="TagCarousel_row__Zuq9Z gap-[6px]">
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                    </div>
                    <div className="TagCarousel_row__Zuq9Z gap-[6px]">
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                      <span className="TagCarousel_skeletonTag__tGP_q rounded-[38px] flex-none" aria-hidden="true" />
                    </div>
                  </div>
                </div>
                <div className="Home_seoBlock__cf4Q8 [border-radius:var(--radius-lg)] [contain-intrinsic-size:auto_457px] [content-visibility:auto]">
                  <div>
                    <div className="Home_seoKeep__mUtt1">
                      <h2>Play the Newest Games Instantly</h2>
                      <p>HahaGames features the latest and best free online games. You can enjoy playing fun games without interruptions from downloads, intrusive ads, or pop-ups. Just load up your favorite games instantly in your web browser and enjoy the experience. You can play our games on desktop and mobile devices. That includes everything from desktop PCs, laptops, and Chromebooks, to the latest smartphones and tablets from Apple and Android.</p>
                    </div>
                    <div className="Home_seoKeep__mUtt1">
                      <h3>Explore by Genre</h3>
                      <p>You’ll find the main categories like clicker, driving games, and shooting games at the top of any page, but there’s also a range of subcategories that will help you find the perfect game. Popular tags include car games, Minecraft, Fireboy and Watergirl, 2-player games, horror, and mahjong.</p>
                    </div>
                    <div className="Home_seoKeep__mUtt1">
                      <div className="PopularTags_container___jCeH">
                        <h3>Popular tags</h3>
                        <ul className="PopularTags_list__kGhas flex flex-wrap [gap:4px_20px]">
                          <li data-season-hub-only="halloween">
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/halloween">Halloween games</a>
                          </li>
                          <li data-season-hub-only="christmas">
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/christmas">Christmas games</a>
                          </li>
                          <li data-season-hub-only="winter">
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/winter">Winter games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/unblocked">Unblocked games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/brainrot">Brainrot games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/fnaf">FNAF games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/stickman">Stickman games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/obby">Obby games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/parkour">Parkour games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/minecraft">Minecraft games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/roblox">Roblox games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/horror">Horror games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/sprunki">Sprunki games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/friday-night-funkin">Friday Night Funkin games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/2-player">2 player games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/1v1">1v1 games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/car">Car games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/zombie">Zombie games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/retro">Retro games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/impostor">Impostor games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/school">School games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/sorting">Sorting games</a>
                          </li>
                          <li>
                            <a className="PopularTags_link__DQwLn [text-underline-offset:0.2em]" href="/tags/medieval">Medieval games</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
            <ImportedFooter />
          </div>
        </div>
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
    </>
  );
}

function ImportedHeader() {
  return (
    <header className="Header_container__B7_rr items-center gap-x-[20px] justify-between [left:0px] [z-index:99999] [@media(min-width:1024px)]:grid-cols-[1fr_auto_1fr]">
      <div className="Header_brand__MZaII items-center flex [min-width:0px]">
        <button className="Header_railToggle___M8w_ items-center inline-flex justify-center [cursor:pointer] [flex-shrink:0]" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">
          <svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}>
            <path d="M3 5h18M3 19h18" />
            <g className="Header_turn__d8hrN">
              <path d="M3 12h8" />
              <path className="Header_pointer__gOtA6 stroke-none" d="M14.5 8.6 20 12l-5.5 3.4z" />
            </g>
          </svg>
        </button>
        <a href="/">
          <div className="Logo_logo__H5Fps min-w-[105px] relative [cursor:pointer]">
            <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
            <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="99" height="48" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
            <span className="pointer-events-none absolute [left:0px] [top:0px]" style={{ width: "99px", height: "48px" }} aria-hidden="true">
              <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT left-[78.73%] absolute top-[-14.08%]" data-season-only="halloween">
                <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="[fill:var(--season-outline,#1d0b3d)] [stroke:var(--season-outline,#1d0b3d)] [stroke-linejoin:round] [stroke-width:1.8]">
                    <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                    <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  </g>
                  <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
                  <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                  <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N left-[80.49%] absolute top-[-9.71%]" data-season-only="christmas">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="[fill:var(--season-outline,#1d0b3d)] [stroke:var(--season-outline,#1d0b3d)] [stroke-linejoin:round] [stroke-width:1.8]">
                    <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                    <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                    <circle cx="21.2" cy="8.6" r="2.3" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
                </svg>
              </span>
              <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX left-[80.45%] absolute top-[-9.36%]" data-season-only="winter">
                <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                  <g className="[fill:var(--season-outline,#1d0b3d)] [stroke:var(--season-outline,#1d0b3d)] [stroke-linejoin:round] [stroke-width:1.8]">
                    <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                    <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                    <circle cx="12" cy="3.6" r="2.7" />
                  </g>
                  <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                  <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
                  <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                  <path className="Logo_hatRib__1odDC [stroke:var(--season-accent,#3aa0e8)] [stroke-linecap:round] [stroke-width:0.7]" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
                  <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
                </svg>
              </span>
            </span>
          </div>
        </a>
      </div>
      <form className="HeaderSearchField_search__UTzvi" role="search">
        <button className="HeaderSearchField_submit__eEBaS items-center flex [cursor:pointer] [z-index:2]" type="submit" tabIndex={-1} aria-label="Search">
          <svg className="HeaderSearchField_decorator__9a0x_ block static [cursor:pointer] [z-index:1]" width="17" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
        <div className="HeaderSearchField_loaderWrapper__7hiLU pointer-events-none absolute right-[20px] [top:50%] [z-index:1]" aria-hidden="true">
          <div className="HeaderSearchField_loader__gR_3E rounded-[50%] hidden left-[calc(50%_+_8px)] absolute [top:50%]" />
        </div>
        <input type="search" name="q" role="combobox" aria-label="Search games" aria-autocomplete="list" aria-expanded="false" placeholder="Search" autoComplete="off" autoCorrect="off" spellCheck="false" maxLength={100} defaultValue="" enterKeyHint="search" />
        <span className={"\x73r-only absolute! whitespace-nowrap [border:0px] [clip:rect(0px,0px,0px,0px)] [overflow:hidden]"} role="status" aria-live="polite" />
      </form>
      <div className="Header_actions__r1_pF items-center flex justify-self-end">
        <div className="ThemeSwitcher_container__v6mmi ThemeSwitcher_changeAnimation__jQppy items-center">
          <button className="ThemeSwitcher_buttons__zP0mj flex [cursor:pointer] [z-index:1]" aria-label="Switch to dark mode">
            <div className="ThemeSwitcher_icon__ZZcQd items-center flex justify-center">
              <svg className="ThemeSwitcher_fill__YwZxt" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.25 15A7.25 7.25 0 0 1 1 7.75c0-2.937 1.688-5.571 4.3-6.708a.5.5 0 0 1 .658.658c-.3.688-.458 1.57-.458 2.55a6.257 6.257 0 0 0 6.25 6.25c.98 0 1.862-.158 2.55-.458a.5.5 0 0 1 .658.658c-1.137 2.613-3.77 4.3-6.708 4.3Z" fill="currentColor" />
              </svg>
              <svg className="ThemeSwitcher_outline__G8JOe" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 4.25c0-.957.14-1.925.5-2.75-2.388 1.04-4 3.479-4 6.25a6.75 6.75 0 0 0 6.75 6.75c2.771 0 5.21-1.612 6.25-4-.825.36-1.793.5-2.75.5A6.75 6.75 0 0 1 5 4.25Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="ThemeSwitcher_icon__ZZcQd ThemeSwitcher_active__XGREH items-center flex justify-center">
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
  );
}

function ImportedFooter() {
  return (
    <footer>
      <div className="Footer_container__1Z6fg flex justify-between relative [border-top:.5px_solid_var(--divider)] [@media(max-width:769px)]:items-center [@media(max-width:769px)]:flex-col [@media(min-width:1600px)]:self-end">
        <div className="Footer_logoBlock__JIgnn flex flex-col justify-between [@media(max-width:769px)]:[min-width:100%]">
          <a href="/">
            <div className="Logo_logo__H5Fps Footer_logo__Hb7NB min-w-[105px] relative [cursor:pointer]">
              <img className="Logo_onLight__1CPuW" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png" srcSet="/site-assets/326de6485b73d089-a31e0defc0e14d369de826f2f7740193.png 132w" sizes="99px" />
              <img className="Logo_onDark__oyni_" style={{ color: "transparent" }} alt="Hahagames logo" loading="eager" width="132" height="64" decoding="async" src="/site-assets/38d91dd759abd564-1f3ed857862bf2fac7d486c0bdcac011.png" />
              <span className="pointer-events-none absolute [left:0px] [top:0px]" style={{ width: "132px", height: "64px" }} aria-hidden="true">
                <span className="Logo_hat__6uqcJ Logo_witchHat__8R6JT left-[78.73%] absolute top-[-14.08%]" data-season-only="halloween">
                  <svg viewBox="0 0 24 18" {...({ focusable: "false", overflow: "visible" } as any)}>
                    <g className="[fill:var(--season-outline,#1d0b3d)] [stroke:var(--season-outline,#1d0b3d)] [stroke-linejoin:round] [stroke-width:1.8]">
                      <ellipse cx="12" cy="15.4" rx="11" ry="2" />
                      <path d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                    </g>
                    <ellipse className="Logo_hatDeep__b9trO" cx="12" cy="15.4" rx="11" ry="2" />
                    <path className="Logo_hatDeep__b9trO" d="M6.2 15 10.4 4.6c.9-2.4 3.4-3.4 5.6-2.1-1.6.4-2.6 1.6-2.4 3.2L17.8 15z" />
                    <path className="Logo_hatAccent__lkKBW" d="M7.7 11.3h8.6l.9 2.4H6.8z" />
                  </svg>
                </span>
                <span className="Logo_hat__6uqcJ Logo_santaHat__mQM0N left-[80.49%] absolute top-[-9.71%]" data-season-only="christmas">
                  <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                    <g className="[fill:var(--season-outline,#1d0b3d)] [stroke:var(--season-outline,#1d0b3d)] [stroke-linejoin:round] [stroke-width:1.8]">
                      <path d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                      <rect x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                      <circle cx="21.2" cy="8.6" r="2.3" />
                    </g>
                    <path className="Logo_hatAccent__lkKBW" d="M5.2 14.5C5.6 8.4 8.6 3.6 13.6 3c3.6-.4 6.2 1.6 7.6 4.9-1.9-.9-4.1-.8-5.3.6 1.6 1.7 2.6 3.7 2.9 6z" />
                    <rect className="Logo_hatWhite__3VdXk" x="3.6" y="13.8" width="16.8" height="4.4" rx="2.2" />
                    <circle className="Logo_hatWhite__3VdXk" cx="21.2" cy="8.6" r="2.3" />
                  </svg>
                </span>
                <span className="Logo_hat__6uqcJ Logo_bobbleHat__YI9LX left-[80.45%] absolute top-[-9.36%]" data-season-only="winter">
                  <svg viewBox="0 0 24 20" {...({ focusable: "false", overflow: "visible" } as any)}>
                    <g className="[fill:var(--season-outline,#1d0b3d)] [stroke:var(--season-outline,#1d0b3d)] [stroke-linejoin:round] [stroke-width:1.8]">
                      <path d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                      <rect x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                      <circle cx="12" cy="3.6" r="2.7" />
                    </g>
                    <path className="Logo_hatAccent__lkKBW" d="M4.8 14C4.8 8 8 4.4 12 4.4S19.2 8 19.2 14z" />
                    <path className="Logo_hatWhite__3VdXk" d="M5.24 10.4Q5.5 9.4 5.99 8.4H18.01Q18.5 9.4 18.76 10.4z" />
                    <rect className="Logo_hatWhite__3VdXk" x="3.8" y="13.7" width="16.4" height="4.4" rx="1.4" />
                    <path className="Logo_hatRib__1odDC [stroke:var(--season-accent,#3aa0e8)] [stroke-linecap:round] [stroke-width:0.7]" d="M6.6 14.8v2.2M9.2 14.8v2.2M11.8 14.8v2.2M14.4 14.8v2.2M17 14.8v2.2" />
                    <circle className="Logo_hatWhite__3VdXk" cx="12" cy="3.6" r="2.7" />
                  </svg>
                </span>
              </span>
            </div>
          </a>
          <p className="Footer_rights__sAiDl [font-size:14px] [font-weight:400] [line-height:135%] [@media(max-width:769px)]:text-center">© 2026 HahaGames. All rights reserved.</p>
        </div>
        <div className="Footer_linksBlock__uGsO3 items-start flex justify-evenly">
          <div className="Footer_links__dHuz3 items-start flex flex-col justify-end">
            <p className="Footer_linksHeader__RbtL_ [font-size:18px] [font-weight:700] [letter-spacing:-0.25px] [line-height:110%]">Information</p>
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
          <div className="Footer_links__dHuz3 items-start flex flex-col justify-end [@media(max-width:520px)]:max-w-[85px]">
            <p className="Footer_linksHeader__RbtL_ [font-size:18px] [font-weight:700] [letter-spacing:-0.25px] [line-height:110%]">Support</p>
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
            <div className="RequestGame_container__STJjI items-center flex gap-[4px] relative [cursor:pointer]">
              <p>
                <span>Request a game</span>
                <svg width="12" height="12" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="m6.31 6.535-.393-.043a1.458 1.458 0 0 1-1.3-1.302 83.81 83.81 0 0 1-.285-3.618c-.027-.548.557-.891 1.033-.62l2.356 1.342L9.537.74a.714.714 0 0 1 .928 0l1.816 1.553L14.637.952c.476-.271 1.06.072 1.032.62a83.682 83.682 0 0 1-.284 3.618 1.458 1.458 0 0 1-1.3 1.302l-.393.043c-1.192.13-2.426.265-3.691.265-1.265 0-2.5-.135-3.691-.265Zm-.585 1.733.394.043c1.181.129 2.514.275 3.882.275 1.368 0 2.701-.146 3.882-.275.133-.015.264-.03.394-.043a3.263 3.263 0 0 0 1.889-.872c.121-.115.304-.149.444-.058 1.007.65 1.715 1.711 1.842 2.97.188 1.86.316 3.909.309 5.778-.008 2.073-1.924 3.846-3.679 2.74-1.102-.693-1.688-1.73-1.907-2.751a.377.377 0 0 0-.364-.304H7.19a.377.377 0 0 0-.364.304c-.22 1.02-.805 2.058-1.907 2.752-1.754 1.105-3.67-.668-3.678-2.741-.008-1.87.12-3.918.308-5.778.127-1.259.835-2.32 1.843-2.97.14-.091.322-.057.444.058a3.262 3.262 0 0 0 1.89.872Zm-1.474 3.625c0-.493.4-.892.893-.892h.281v-.281a.893.893 0 0 1 1.786 0V11h.282a.893.893 0 0 1 0 1.786H7.21v.282a.893.893 0 0 1-1.786 0v-.282h-.28a.893.893 0 0 1-.894-.893Zm9.093-1.048c.494 0 .893.4.893.893v.31a.893.893 0 1 1-1.786 0v-.31c0-.493.4-.893.893-.893Z" fill="#868487" />
                </svg>
              </p>
            </div>
          </div>
        </div>
        <nav className="LocaleSwitcher_switcher__qNjSC items-center flex gap-[10px] justify-center relative" aria-label="Language">
          <button className="LocaleSwitcher_button___TNwD LocaleSwitcher_selector__RR3to items-center flex gap-[8px] justify-center uppercase [cursor:pointer] [font-size:16px] [font-weight:600]" aria-expanded="false" aria-haspopup="true" aria-label="Select your language"><img className="absolute" style={{ color: "transparent" }} alt="" loading="lazy" width="42" height="42" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</button>
          <div className="LocaleSwitcher_popoverWrapper__qj4ht absolute [z-index:100] [@media(max-width:768px)]:bottom-[calc(100%_+_10px)] [@media(max-width:768px)]:[left:50%] [@media(min-width:769px)]:right-[calc(100%_+_10px)] [@media(min-width:769px)]:[top:50%]">
            <div className="LocaleSwitcher_popoverContent__7vQ_T rounded-[8px] flex flex-col gap-[14px] [border:1px_solid_var(--divider)]">
              <p className="LocaleSwitcher_title__0oJ_4 whitespace-nowrap [font-size:18px]">Select your language</p>
              <ul className="LocaleSwitcher_localesWrapper__Y0elz flex flex-col gap-[12px] list-none">
                <li>
                  <a className="LocaleSwitcher_localeLink__MCLNE LocaleSwitcher_active__qO_FR" aria-current="page" href="/" lang="en"><img style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/ec5870419ed6ee6e.png" />en</a>
                </li>
                <li>
                  <a className="LocaleSwitcher_localeLink__MCLNE" href="/es" lang="es"><img style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/edd825b2e64c37ff.png" />es</a>
                </li>
                <li>
                  <a className="LocaleSwitcher_localeLink__MCLNE" href="/pt" lang="pt"><img style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/e99f04ffad724829.png" />pt</a>
                </li>
                <li>
                  <a className="LocaleSwitcher_localeLink__MCLNE" href="/de" lang="de"><img style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/b070b843ccb5b9b5.png" />de</a>
                </li>
                <li>
                  <a className="LocaleSwitcher_localeLink__MCLNE" href="/hi" lang="hi"><img style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/815c179b0e0cfeed.png" />hi</a>
                </li>
                <li>
                  <a className="LocaleSwitcher_localeLink__MCLNE" href="/tr" lang="tr"><img style={{ color: "transparent" }} alt="" loading="lazy" width="24" height="24" decoding="async" src="/site-assets/c68ffde22d0094fe.png" />tr</a>
                </li>
              </ul>
            </div>
            <div className="LocaleSwitcher_pointer__5qNDY absolute [z-index:99]" aria-hidden="true" />
          </div>
        </nav>
      </div>
    </footer>
  );
}
