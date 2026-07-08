import Illustration from "../svgs/svg-illustration";
import Icon3 from "../svgs/svg-icon3";
import Tile2, { type Tile2Data } from "../components/tile2";
import Logo from "../components/logo";
import { Tile2_styles } from "../_styles";
import { logos as logosContent } from "../content";
const Tile2_data: Tile2Data[] = [
    { text: "Uniflancer", text2: "SaaS" },
    { text: "InsureVisor CRM", text2: "SaaS" },
    { text: "Smeet Ghori", text2: "Founder" },
    { text: "Aahav Labs", text2: "Founder" },
    { ariahidden: "true", text: "Uniflancer", text2: "SaaS" },
    { ariahidden: "true", text: "InsureVisor CRM", text2: "SaaS" },
    { ariahidden: "true", text: "Smeet Ghori", text2: "Founder" },
    { ariahidden: "true", text: "Aahav Labs", text2: "Founder" }
];
/** Gallery Showcase section. */
export default function GalleryShowcaseSection({ tile2Data = Tile2_data, logos = logosContent } = {}) {
  return (
    <section className="block" id="services">
      <div className="block py-[61.1px] px-[57.3px] max-md:py-[40.7px] max-md:px-[0.85rem] md:max-lg:py-14 md:max-lg:px-7 2xl:py-18 2xl:px-[67.5px]">
        <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5">
          <div className="flex justify-center items-center gap-[15.3px] max-md:gap-[0.85rem] md:max-lg:gap-3.5 2xl:gap-4.5">
            <div className="w-full h-px block" style={{ backgroundImage: "linear-gradient(90deg, var(--background), var(--clr-1))" }} />
            {" "}
            <h2 className="block font-semibold whitespace-nowrap text-nowrap max-lg:text-sm max-md:leading-[1rem] md:max-lg:leading-[1.0625rem]" data-component="heading">
              Services
            </h2>
            {" "}
            <div className="w-full h-px block" style={{ backgroundImage: "linear-gradient(270deg, var(--background), var(--clr-1))" }} />
            {" "}
          </div>
          {" "}
          <div className="block pt-[122.3px] max-md:pt-[40.7px] md:max-lg:pt-21 2xl:pt-36" />
          {" "}
          <div className="grid gap-[1.4375rem] [grid-auto-columns:1fr] grid-cols-3 max-md:gap-[0.85rem] max-md:grid-cols-1 md:max-lg:gap-3.5 2xl:gap-[1.6875rem]">
            <div className="grid relative pt-[1.9125rem] px-[1.9125rem] rounded-[15.3px] gap-[15.3px] [grid-auto-columns:1fr] overflow-hidden bg-color-001 grid-cols-1 max-md:pt-[27.1px] max-md:px-[27.1px] max-md:rounded-[13.6px] max-md:gap-[0.425rem] md:max-lg:pt-7 md:max-lg:px-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:pt-9 2xl:px-9 2xl:rounded-[18px] 2xl:gap-4.5" data-ditto-id="style-div-6">
              <h3 className="block relative z-2 text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] md:max-lg:h-[2.8875rem] md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]" data-component="heading">
                Landing page
              </h3>
              {" "}
              <div className="block relative z-2 text-muted-foreground max-md:mb-[27.1px]">
                {" Crafting high-converting landing pages with modern design "}
              </div>
              {" "}
              <div className="block relative z-2 pt-[15.3px] px-[15.3px] rounded-tl-[15.3px] rounded-tr-[15.3px] overflow-hidden aspect-square bg-color-003 shadow-[var(--color-004)_0px_0px_30px_0px,var(--clr-0)_0px_-4px_4px_0px_inset] max-md:pt-[0.85rem] max-md:px-[0.85rem] max-md:rounded-tl-[13.6px] max-md:rounded-tr-[13.6px] md:max-lg:-mx-7 md:max-lg:pt-3.5 md:max-lg:px-3.5 md:max-lg:rounded-tl-[14px] md:max-lg:rounded-tr-[14px] 2xl:pt-4.5 2xl:px-4.5 2xl:rounded-tl-[18px] 2xl:rounded-tr-[18px]">
                <div className="h-full flex relative pt-[49.7px] pl-[15.3px] rounded-tl-lg rounded-tr-lg flex-col gap-[1.4375rem] overflow-hidden max-md:pt-11 max-md:pl-[0.85rem] max-md:rounded-tl-[6.8px] max-md:rounded-tr-[6.8px] max-md:gap-[20.3px] md:max-lg:pt-[45.5px] md:max-lg:pl-3.5 md:max-lg:rounded-tl-[7px] md:max-lg:rounded-tr-[7px] md:max-lg:gap-[1.3125rem] 2xl:pt-[58.5px] 2xl:pl-4.5 2xl:rounded-tl-[9px] 2xl:rounded-tr-[9px] 2xl:gap-[1.6875rem]">
                  <div className="block text-muted-foreground font-medium">
                    {" Could even attract"}
                    <br className="inline" />
                    {"ALIENS "}
                  </div>
                  {" "}
                  <div className="flex py-1 px-[0.475rem] rounded-sm justify-center items-center self-start gap-1 text-[0.5rem] leading-[0.5625rem] max-md:py-[0.2125rem] max-md:px-[0.425rem] max-md:rounded-[3.4px] max-md:gap-[0.2125rem] max-lg:text-[0.5625rem] max-md:leading-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.4375rem] md:max-lg:gap-[3.5px] md:max-lg:leading-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[0.5625rem] 2xl:rounded-[4.5px] 2xl:gap-[4.5px] 2xl:text-[0.5625rem] 2xl:leading-[0.6875rem]" style={{ backgroundImage: "linear-gradient(135deg, var(--color-004), var(--foreground))" }}>
                    <div className="w-[2.5625rem] block relative text-clr-2 [background-size:200%] [background-position:42.0099%_0px] [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-2)] [animation-name:shine-text] [animation-duration:3s] [animation-timing-function:linear] [animation-iteration-count:infinite] max-lg:w-11.5 max-md:[background-position:78.7765%_0px] md:max-lg:[background-position:108.737%_0px] 2xl:w-[3.0625rem] 2xl:[background-position:43.2832%_0px]" style={{ backgroundImage: "linear-gradient(120deg, var(--foreground) 30%, var(--foreground) 50%, var(--foreground) 70%)" }}>
                      Get Started
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="h-full flex absolute top-0 inset-x-0 -z-1 min-w-0 justify-center items-center overflow-hidden">
                    <img className="w-[17.1875rem] h-[17.1875rem] block absolute top-0 min-w-0 max-w-full overflow-clip align-middle [filter:contrast(1)] max-md:w-[16.6875rem] max-md:h-[16.6875rem] md:max-lg:w-50 md:max-lg:h-50 2xl:w-81 2xl:h-81" data-component="image" alt="" sizes="(max-width: 976px) 100vw, 976px" src="/assets/cloned/images/35e7ce65b5ca.png" srcSet="/assets/cloned/images/2f0e98dfa3e1.png 500w, /assets/cloned/images/2f0e98dfa3e1.png 976w" />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="grid relative pt-[1.9125rem] px-[1.9125rem] rounded-[15.3px] gap-[15.3px] [grid-auto-columns:1fr] overflow-hidden bg-color-001 grid-cols-1 max-md:pt-[27.1px] max-md:px-[27.1px] max-md:rounded-[13.6px] max-md:gap-[0.425rem] md:max-lg:pt-7 md:max-lg:px-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:pt-9 2xl:px-9 2xl:rounded-[18px] 2xl:gap-4.5" data-ditto-id="style-div-7">
              <h3 className="block relative z-2 text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] md:max-lg:h-[2.8875rem] md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]" data-component="heading">
                Full-Stack Solutions
              </h3>
              {" "}
              <div className="block relative z-2 text-muted-foreground max-md:mb-[27.1px]">
                {" We engineer complete digital solutions from code to cloud "}
              </div>
              {" "}
              <div className="flex relative z-2 rounded-tl-[15.3px] rounded-tr-[15.3px] justify-between items-start aspect-square bg-color-003 shadow-[var(--color-004)_0px_0px_30px_0px,var(--clr-0)_0px_-4px_4px_0px_inset] max-md:rounded-tl-[13.6px] max-md:rounded-tr-[13.6px] max-lg:[align-self:end] max-lg:overflow-hidden md:max-lg:-mx-7 md:max-lg:rounded-tl-[14px] md:max-lg:rounded-tr-[14px] 2xl:rounded-tl-[18px] 2xl:rounded-tr-[18px]" id="w-node-_7a6c2b99-865f-c1c1-6f03-08e593d77839-f7d50ac4">
                <div className="flex pr-[15.3px] pb-[15.3px] rounded-tl-[15.3px] rounded-br-[15.3px] flex-col gap-[15.3px] overflow-hidden bg-clr-12 shadow-[var(--clr-0)_0px_-4px_4px_0px_inset,var(--clr-11)_0px_0px_30px_0px] max-md:pr-[0.85rem] max-md:pb-[0.85rem] max-md:rounded-tl-[13.6px] max-md:rounded-br-[13.6px] max-md:gap-[0.425rem] md:max-lg:pr-[0.4375rem] md:max-lg:pb-[0.4375rem] md:max-lg:rounded-tl-[14px] md:max-lg:rounded-br-[14px] md:max-lg:gap-[0.4375rem] 2xl:pr-4.5 2xl:pb-4.5 2xl:rounded-tl-[18px] 2xl:rounded-br-[18px] 2xl:gap-4.5">
                  <div className="h-[152.9px] block rounded-tl-[15.3px] rounded-br-lg bg-background max-md:h-[8.475rem] max-md:rounded-tl-[13.6px] max-md:rounded-br-[6.8px] md:max-lg:h-17.5 md:max-lg:rounded-tl-[14px] md:max-lg:rounded-br-[7px] 2xl:h-45 2xl:rounded-tl-[18px] 2xl:rounded-br-[9px]" />
                  {" "}
                  <div className="flex gap-1 max-md:gap-[0.2125rem] md:max-lg:gap-[3.5px] 2xl:gap-[4.5px]">
                    <div className="flex ml-1 py-[5.7px] px-[11.5px] rounded-lg items-center gap-1 text-[0.75rem] bg-background shadow-[var(--surface-2)_-2px_-2px_6px_0px] max-md:ml-[0.2125rem] max-md:py-[0.3125rem] max-md:px-2.5 max-md:rounded-[6.8px] max-md:gap-[0.2125rem] max-md:text-[0.625rem] md:max-lg:ml-[3.5px] md:max-lg:py-[5.3px] md:max-lg:px-[10.5px] md:max-lg:rounded-[7px] md:max-lg:gap-[3.5px] md:max-lg:text-[0.6875rem] 2xl:ml-[4.5px] 2xl:py-[0.425rem] 2xl:px-[13.5px] 2xl:rounded-[9px] 2xl:gap-[4.5px] 2xl:text-[0.875rem]">
                      <div className="h-full block text-muted-foreground whitespace-nowrap">
                        Deploy Now
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <Illustration />
                {" "}
                <div className="flex p-[15.3px] rounded-tl-[15.3px] flex-col self-end gap-[15.3px] bg-clr-12 shadow-[var(--clr-0)_0px_-4px_4px_0px_inset,var(--clr-11)_0px_0px_30px_0px] max-md:p-[0.85rem] max-md:rounded-tl-[13.6px] max-lg:flex-1 max-md:gap-2.5 md:max-lg:p-[0.4375rem] md:max-lg:rounded-tl-[14px] md:max-lg:gap-[10.5px] 2xl:p-4.5 2xl:rounded-tl-[18px] 2xl:gap-4.5">
                  <div className="flex p-[0.475rem] rounded-lg justify-center items-center self-start bg-background shadow-[var(--surface-2)_-2px_-2px_6px_0px] max-md:p-[0.2125rem] max-md:rounded-[6.8px] md:max-lg:p-[3.5px] md:max-lg:rounded-[7px] 2xl:p-[0.5625rem] 2xl:rounded-[9px]">
                    <img className="w-full h-[0.9375rem] block max-w-full shrink-0 overflow-clip object-contain aspect-square align-middle max-md:h-3.5 md:max-lg:h-[0.6875rem] 2xl:h-4.5" data-component="image" alt="" src="/assets/cloned/images/14cdde5f5577.png" />
                    {" "}
                  </div>
                  {" "}
                  <div className="block overflow-hidden whitespace-nowrap text-nowrap">
                    Want Website?
                  </div>
                  {" "}
                  <div className="block text-muted-foreground text-[0.75rem] max-md:text-[0.625rem] md:max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                    <div className="block">
                      Don't worry
                    </div>
                    {" "}
                    <div className="block">
                      Here is QUOTE
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="w-full flex relative py-[0.475rem] px-[15.3px] rounded-lg justify-center items-center self-center gap-1 max-md:py-[0.3125rem] max-md:px-2.5 max-md:rounded-[6.8px] max-md:gap-[0.2125rem] md:max-lg:py-[5.3px] md:max-lg:px-[10.5px] md:max-lg:rounded-[7px] md:max-lg:gap-[3.5px] 2xl:py-[0.5625rem] 2xl:px-4.5 2xl:rounded-[9px] 2xl:gap-[4.5px]" style={{ backgroundImage: "linear-gradient(135deg, var(--color-004), var(--foreground))" }}>
                    <div className="block">
                      Let's Start!
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="grid relative pt-[1.9125rem] px-[1.9125rem] rounded-[15.3px] gap-[15.3px] [grid-auto-columns:1fr] overflow-hidden bg-color-001 grid-cols-1 max-md:pt-[27.1px] max-md:px-[27.1px] max-md:rounded-[13.6px] max-md:gap-[0.425rem] md:max-lg:pt-7 md:max-lg:px-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:pt-9 2xl:px-9 2xl:rounded-[18px] 2xl:gap-4.5" data-ditto-id="style-div-8">
              <h3 className="block relative z-2 text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] md:max-lg:h-[2.8875rem] md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]" data-component="heading">
                AI Automation
              </h3>
              {" "}
              <div className="block relative z-2 text-muted-foreground max-md:mb-[27.1px]">
                {" We build AI agents and automations that save hours and scale output "}
              </div>
              {" "}
              <div className="block relative z-2 p-[15.3px] rounded-tl-[15.3px] rounded-tr-[15.3px] overflow-hidden aspect-square bg-color-003 shadow-[var(--color-004)_0px_0px_30px_0px,var(--clr-0)_0px_-4px_4px_0px_inset] max-md:p-[0.85rem] max-md:rounded-tl-[13.6px] max-md:rounded-tr-[13.6px] md:max-lg:p-3.5 md:max-lg:rounded-tl-[14px] md:max-lg:rounded-tr-[14px] 2xl:p-4.5 2xl:rounded-tl-[18px] 2xl:rounded-tr-[18px]" data-ditto-id="style-div-9">
                <div className="flex mb-[0.475rem] justify-between items-center max-md:mb-[0.425rem] md:max-lg:mb-[0.4375rem] 2xl:mb-[0.5625rem]">
                  <div className="border border-solid border-border block py-1 px-[0.475rem] rounded-sm bg-background shadow-[var(--surface-2)_-2px_-2px_6px_0px] max-md:py-[0.2125rem] max-md:px-[0.425rem] max-md:rounded-[3.4px] md:max-lg:py-[3.5px] md:max-lg:px-[0.4375rem] 2xl:py-[4.5px] 2xl:px-[0.5625rem] 2xl:rounded-[4.5px]">
                    <div className="block text-muted-foreground text-[0.75rem] whitespace-nowrap max-md:text-[0.625rem] md:max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                      E-mail Sending..
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="w-[1.9125rem] h-[1.9125rem] flex rounded-sm justify-center items-center bg-surface-2 shadow-[var(--color-005)_0px_0px_0px_1px,var(--color-005)_0px_0px_18px_0px] [animation-name:rotate-slow] [animation-duration:12s] [animation-timing-function:linear] [animation-iteration-count:infinite] max-md:w-[27.1px] max-md:h-[27.1px] max-md:rounded-[3.4px] md:max-lg:w-7 md:max-lg:h-7 2xl:w-9 2xl:h-9 2xl:rounded-[4.5px]" aria-hidden="true">
                    <Icon3 />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="flex mb-[0.475rem] gap-[0.475rem] max-md:mb-[0.425rem] max-md:gap-[0.425rem] md:max-lg:mb-[0.4375rem] md:max-lg:gap-[0.4375rem] 2xl:mb-[0.5625rem] 2xl:gap-[0.5625rem]" aria-hidden="true">
                  <div className="border border-solid border-color-002 block py-1 px-[0.475rem] rounded-lg text-[0.75rem] bg-color-006 shadow-[var(--color-006)_0px_0px_0px_1px,var(--surface-2)_-2px_-2px_6px_0px] max-md:py-[0.2125rem] max-md:px-[0.425rem] max-md:rounded-[6.8px] max-md:text-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.4375rem] md:max-lg:rounded-[7px] md:max-lg:text-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[0.5625rem] 2xl:rounded-[9px] 2xl:text-[0.875rem]">
                    IT Agency
                  </div>
                  {" "}
                  <div className="border border-solid border-color-002 block py-1 px-[0.475rem] rounded-lg text-[0.75rem] bg-color-006 shadow-[var(--color-006)_0px_0px_0px_1px,var(--surface-2)_-2px_-2px_6px_0px] max-md:py-[0.2125rem] max-md:px-[0.425rem] max-md:rounded-[6.8px] max-md:text-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.4375rem] md:max-lg:rounded-[7px] md:max-lg:text-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[0.5625rem] 2xl:rounded-[9px] 2xl:text-[0.875rem]">
                    Founders
                  </div>
                  {" "}
                  <div className="border border-solid border-color-002 block py-1 px-[0.475rem] rounded-lg text-[0.75rem] bg-color-006 shadow-[var(--color-006)_0px_0px_0px_1px,var(--surface-2)_-2px_-2px_6px_0px] max-md:py-[0.2125rem] max-md:px-[0.425rem] max-md:rounded-[6.8px] max-md:text-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.4375rem] md:max-lg:rounded-[7px] md:max-lg:text-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[0.5625rem] 2xl:rounded-[9px] 2xl:text-[0.875rem]">
                    SaaS
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="h-[8.25rem] block relative mb-[0.475rem] overflow-hidden max-md:h-32 max-md:mb-[0.425rem] md:max-lg:h-[69.1px] md:max-lg:mb-[0.4375rem] 2xl:h-[155.5px] 2xl:mb-[0.5625rem]" style={{ maskImage: "linear-gradient(var(--clr-2) 0%, var(--color-004) 15%, var(--color-004) 85%, var(--clr-2) 100%)" }}>
                  <div className="flex flex-col gap-[0.475rem] [animation-name:scroll-vert] [animation-duration:8s] [animation-timing-function:linear] [animation-iteration-count:infinite] max-md:gap-[0.425rem] md:max-lg:gap-[0.4375rem] 2xl:gap-[0.5625rem]">
                    {tile2Data.map((d, i) => <Tile2 key={i} d={d} styles={Tile2_styles[i]} />)}
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="flex flex-col gap-y-1 max-md:gap-y-[0.2125rem] md:max-lg:gap-y-[3.5px] 2xl:gap-y-[4.5px]">
                  <div className="flex p-1 rounded-[999px] items-center gap-x-1 bg-surface-2 max-md:p-[0.2125rem] max-md:gap-x-[0.2125rem] md:max-lg:p-[3.5px] md:max-lg:gap-x-[3.5px] 2xl:p-[4.5px] 2xl:gap-x-[4.5px]">
                    <span className="h-1.5 block opacity-[0.586892] rounded-[999px] bg-foreground [animation-name:pulse-step] [animation-duration:3s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] max-md:h-[0.3375rem] md:max-lg:h-[0.35rem] 2xl:h-[0.45rem]" />
                    {" "}
                    <span className="h-1.5 block opacity-[0.461134] rounded-[999px] bg-color-004 [animation-name:pulse-step] [animation-duration:3s] [animation-timing-function:ease-in-out] [animation-delay:0.2s] [animation-iteration-count:infinite] max-md:h-[0.3375rem] md:max-lg:h-[0.35rem] 2xl:h-[0.45rem]" />
                    {" "}
                    <span className="h-1.5 block opacity-[0.380783] rounded-[999px] bg-foreground [animation-name:pulse-step] [animation-duration:3s] [animation-timing-function:ease-in-out] [animation-delay:0.4s] [animation-iteration-count:infinite] max-md:h-[0.3375rem] md:max-lg:h-[0.35rem] 2xl:h-[0.45rem]" />
                    {" "}
                  </div>
                  {" "}
                  <div className="flex justify-between text-muted-foreground text-[0.625rem] max-lg:text-[0.5625rem] 2xl:text-[0.75rem]" aria-hidden="true">
                    <span className="block">
                      Draft
                    </span>
                    {" "}
                    <span className="block">
                      Schedule
                    </span>
                    {" "}
                    <span className="block">
                      Sent
                    </span>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="grid relative pt-[1.9125rem] px-[1.9125rem] rounded-[15.3px] gap-[15.3px] [grid-auto-columns:1fr] overflow-hidden bg-color-001 grid-cols-1 max-md:pt-[27.1px] max-md:px-[27.1px] max-md:rounded-[13.6px] max-md:gap-[0.425rem] md:max-lg:pt-7 md:max-lg:px-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:pt-9 2xl:px-9 2xl:rounded-[18px] 2xl:gap-4.5" data-ditto-id="style-div-10">
              <h3 className="block relative z-2 text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] md:max-lg:h-[2.8875rem] md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]" data-component="heading">
                Cyber Security
              </h3>
              {" "}
              <div className="block relative z-2 text-muted-foreground max-md:mb-[27.1px]">
                {" We secure your stack with audits, hardening, and continuous monitoring "}
              </div>
              {" "}
              <div className="flex relative z-2 pt-[15.3px] pb-[11.5px] px-[15.3px] rounded-tl-[15.3px] rounded-tr-[15.3px] flex-col overflow-hidden aspect-square text-color-004 bg-color-003 shadow-[var(--color-004)_0px_0px_30px_0px,var(--clr-0)_0px_-4px_4px_0px_inset] max-md:pt-[0.85rem] max-md:pb-2.5 max-md:px-[0.85rem] max-md:rounded-tl-[13.6px] max-md:rounded-tr-[13.6px] md:max-lg:pt-3.5 md:max-lg:pb-[10.5px] md:max-lg:px-3.5 md:max-lg:rounded-tl-[14px] md:max-lg:rounded-tr-[14px] 2xl:pt-4.5 2xl:pb-[13.5px] 2xl:px-4.5 2xl:rounded-tl-[18px] 2xl:rounded-tr-[18px]">
                <div className="flex mb-[0.475rem] justify-between items-start max-md:mb-[0.425rem] md:max-lg:mb-[0.4375rem] 2xl:mb-[0.5625rem]">
                  <div className="flex items-center gap-[0.475rem] text-foreground text-[1.0625rem] font-semibold max-md:gap-[0.425rem] max-md:text-[0.9375rem] md:max-lg:gap-[0.4375rem] md:max-lg:text-[1rem] 2xl:gap-[0.5625rem] 2xl:text-[1.25rem]">
                    {" Security Status "}
                    <span className="block py-1 px-[0.6rem] rounded-[999px] text-clr-7 text-[0.75rem] font-medium bg-clr-13 max-md:py-[0.2125rem] max-md:px-[8.5px] max-md:text-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.55rem] md:max-lg:text-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[11.3px] 2xl:text-[0.875rem]">
                      34 New
                    </span>
                    {" "}
                  </div>
                  {" "}
                  <div className="border border-solid border-color-005 block py-[5.7px] px-[11.5px] rounded-[999px] text-foreground text-[0.75rem] bg-background shadow-[var(--surface-2)_-2px_-2px_6px_0px] max-md:py-[0.3125rem] max-md:px-2.5 max-lg:text-[0.6875rem] md:max-lg:py-[5.3px] md:max-lg:px-[10.5px] 2xl:py-[0.425rem] 2xl:px-[13.5px] 2xl:text-[0.875rem]">
                    Yearly
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="block mb-[15.3px] text-muted-foreground text-[0.75rem] max-md:mb-[0.85rem] max-lg:text-[0.6875rem] md:max-lg:mb-3.5 2xl:mb-4.5 2xl:text-[0.875rem]">
                  {" Viewing last 6 months report "}
                </div>
                {" "}
                <div className="border border-dashed border-surface-3 grid relative pt-[11.5px] pb-[0.475rem] px-[11.5px] rounded-lg flex-1 gap-x-[15.3px] grid-cols-[65.3594px_169.656px] max-md:pt-2.5 max-md:pb-[0.425rem] max-md:px-2.5 max-md:rounded-[6.8px] max-md:gap-x-[0.85rem] max-md:grid-cols-[55.2188px_175.375px] md:max-lg:pt-[10.5px] md:max-lg:pb-[0.4375rem] md:max-lg:px-[10.5px] md:max-lg:rounded-[7px] md:max-lg:gap-x-3.5 md:max-lg:grid-cols-[57px_111px] 2xl:pt-[13.5px] 2xl:pb-[0.5625rem] 2xl:px-[13.5px] 2xl:rounded-[9px] 2xl:gap-x-4.5 2xl:grid-cols-[76px_201px]">
                  <div className="block relative opacity-50 col-start-2 row-start-1 [background-size:auto,_auto] [background-position:0%_0%,_0%_0%] [background-repeat:repeat,_repeat] [background-clip:border-box,_border-box] [background-origin:padding-box,_padding-box] [background-attachment:scroll,_scroll] [background-blend-mode:normal,_normal] [-webkit-background-clip:border-box,_border-box] pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(0deg, var(--surface-2) 0px, var(--surface-2) 1px, var(--clr-2) 1px, var(--clr-2) 25%), repeating-linear-gradient(90deg, var(--surface-2) 0px, var(--surface-2) 1px, var(--clr-2) 1px, var(--clr-2) 16.6667%)" }} aria-hidden="true" />
                  {" "}
                  <div className="grid relative z-1 grid-cols-subgrid col-span-full row-start-1 grid-rows-4">
                    <div className="grid items-center grid-cols-subgrid col-span-full">
                      <div className="flex items-center col-start-1 text-muted-foreground text-[0.75rem] whitespace-nowrap text-nowrap max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                        Operational
                      </div>
                      {" "}
                      <div className="h-full grid relative items-center col-start-2 grid-cols-6 grid-rows-1 aspect-[5.663] max-md:aspect-[5.165] md:max-lg:aspect-[8.027] 2xl:aspect-[5.671]">
                        <span className="h-[1.2125rem] block relative rounded-[15.3px] self-center col-start-3 col-end-4 overflow-hidden [background-size:150%_100%] shadow-[var(--clr-11)_0px_8px_20px_-12px] [animation-name:bar-in] [animation-duration:0.8s] [animation-fill-mode:both] max-md:h-[21.9px] max-md:rounded-[13.6px] md:max-lg:h-[9.1px] md:max-lg:rounded-[14px] 2xl:h-[1.4375rem] 2xl:rounded-[18px]" style={{ backgroundImage: "linear-gradient(var(--foreground), var(--clr-14))" }} />
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="grid items-center grid-cols-subgrid col-span-full">
                      <div className="flex items-center col-start-1 text-muted-foreground text-[0.75rem] whitespace-nowrap text-nowrap max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                        Structural
                      </div>
                      {" "}
                      <div className="h-full grid relative items-center col-start-2 grid-cols-6 grid-rows-1 aspect-[5.659] max-md:aspect-[5.163] md:max-lg:aspect-[8.027] 2xl:aspect-[5.671]">
                        <span className="h-[1.2125rem] border border-dashed border-surface block rounded-[15.3px] self-center col-start-1 col-end-3 bg-surface-3 shadow-[var(--clr-11)_0px_8px_20px_-12px] [animation-name:bar-in] [animation-duration:0.8s] [animation-fill-mode:both] max-md:h-[21.9px] max-md:rounded-[13.6px] md:max-lg:h-[9.1px] md:max-lg:rounded-[14px] 2xl:h-[1.4375rem] 2xl:rounded-[18px]" />
                        {" "}
                        <span className="h-[1.2125rem] block relative rounded-[15.3px] self-center col-start-4 col-end-6 overflow-hidden [background-size:150%_100%] shadow-[var(--clr-11)_0px_8px_20px_-12px] [animation-name:bar-in] [animation-duration:0.8s] [animation-fill-mode:both] max-md:h-[21.9px] max-md:rounded-[13.6px] md:max-lg:h-[9.1px] md:max-lg:rounded-[14px] 2xl:h-[1.4375rem] 2xl:rounded-[18px]" style={{ backgroundImage: "linear-gradient(var(--foreground), var(--clr-14))" }} />
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="grid items-center grid-cols-subgrid col-span-full">
                      <div className="flex items-center col-start-1 text-muted-foreground text-[0.75rem] whitespace-nowrap text-nowrap max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                        Reputational
                      </div>
                      {" "}
                      <div className="h-full grid relative items-center col-start-2 grid-cols-6 grid-rows-1 aspect-[5.659] max-md:aspect-[5.165] md:max-lg:aspect-[8.027] 2xl:aspect-[5.671]">
                        <span className="h-[1.2125rem] block relative rounded-[15.3px] self-center col-start-2 col-end-4 overflow-hidden [background-size:150%_100%] shadow-[var(--clr-11)_0px_8px_20px_-12px] [animation-name:bar-in] [animation-duration:0.8s] [animation-fill-mode:both] max-md:h-[21.9px] max-md:rounded-[13.6px] md:max-lg:h-[9.1px] md:max-lg:rounded-[14px] 2xl:h-[1.4375rem] 2xl:rounded-[18px]" style={{ backgroundImage: "linear-gradient(var(--foreground), var(--clr-14))" }} />
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="grid items-center grid-cols-subgrid col-span-full">
                      <div className="flex items-center col-start-1 text-muted-foreground text-[0.75rem] whitespace-nowrap text-nowrap max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                        Accidental
                      </div>
                      {" "}
                      <div className="h-full grid relative items-center col-start-2 grid-cols-6 grid-rows-1 aspect-[5.659] max-md:aspect-[5.163] md:max-lg:aspect-[8.027] 2xl:aspect-[5.671]">
                        <span className="h-[1.2125rem] block relative rounded-[15.3px] self-center col-start-2 col-end-5 overflow-hidden [background-size:150%_100%] shadow-[var(--clr-11)_0px_8px_20px_-12px] [animation-name:bar-in] [animation-duration:0.8s] [animation-fill-mode:both] max-md:h-[21.9px] max-md:rounded-[13.6px] md:max-lg:h-[9.1px] md:max-lg:rounded-[14px] 2xl:h-[1.4375rem] 2xl:rounded-[18px]" style={{ backgroundImage: "linear-gradient(var(--foreground), var(--clr-14))" }} />
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="grid mt-1 pt-[0.475rem] col-start-2 row-start-2 text-muted-foreground text-[0.75rem] text-center grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr] grid-rows-1 aspect-[6.53] max-md:mt-[0.2125rem] max-md:pt-[0.425rem] max-md:text-[0.625rem] max-md:aspect-[8.34] md:max-lg:mt-[3.5px] md:max-lg:pt-[0.4375rem] md:max-lg:grid-cols-[18px_18px_19px_17px_21px_18px] md:max-lg:text-[0.6875rem] md:max-lg:aspect-[5.115] 2xl:mt-[4.5px] 2xl:pt-[0.5625rem] 2xl:text-[0.875rem] 2xl:aspect-[6.571]" aria-hidden="true">
                    <span className="flex justify-center items-center">
                      Jan
                    </span>
                    <span className="flex justify-center items-center">
                      Feb
                    </span>
                    <span className="flex justify-center items-center">
                      Mar
                    </span>
                    <span className="flex justify-center items-center">
                      Apr
                    </span>
                    <span className="flex justify-center items-center">
                      May
                    </span>
                    <span className="flex justify-center items-center">
                      Jun
                    </span>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="flex mt-[11.5px] justify-center items-center gap-[19.1px] text-foreground text-[0.75rem] max-md:mt-2.5 max-md:gap-[1.0625rem] max-md:text-[0.625rem] md:max-lg:mt-[10.5px] md:max-lg:gap-[17.5px] md:max-lg:text-[0.6875rem] 2xl:mt-[13.5px] 2xl:gap-[22.5px] 2xl:text-[0.875rem]" aria-hidden="true">
                  <span className="flex items-center gap-[5.7px] max-md:gap-[0.3125rem] md:max-lg:gap-[5.3px] 2xl:gap-[0.425rem]">
                    <span className="w-[9.5px] h-[9.5px] block rounded-[999px] bg-foreground shadow-[var(--clr-15)_0px_0px_8px_0px] max-md:w-[8.5px] max-md:h-[8.5px] md:max-lg:w-1.5 md:max-lg:h-[0.55rem] 2xl:w-[11.3px] 2xl:h-[11.3px]" />
                    Security Events
                  </span>
                  {" "}
                  <span className="flex items-center gap-[5.7px] max-md:gap-[0.3125rem] md:max-lg:gap-[5.3px] 2xl:gap-[0.425rem]">
                    <span className="w-[9.5px] h-[9.5px] border border-solid border-surface-4 block rounded-[999px] bg-surface-3 max-md:w-[8.5px] max-md:h-[8.5px] md:max-lg:w-[0.4125rem] md:max-lg:h-[0.55rem] 2xl:w-[11.3px] 2xl:h-[11.3px]" />
                    Login Attempts
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="grid relative pt-[1.9125rem] px-[1.9125rem] rounded-[15.3px] gap-[15.3px] [grid-auto-columns:1fr] overflow-hidden bg-color-001 grid-cols-1 max-md:pt-[27.1px] max-md:px-[27.1px] max-md:rounded-[13.6px] max-md:gap-[0.425rem] md:max-lg:pt-7 md:max-lg:px-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:pt-9 2xl:px-9 2xl:rounded-[18px] 2xl:gap-4.5" data-ditto-id="style-div-11">
              <h3 className="block relative z-2 text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] md:max-lg:h-[2.8875rem] md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]" data-component="heading">
                E-commerce Development
              </h3>
              {" "}
              <div className="block relative z-2 text-muted-foreground max-md:mb-[27.1px]">
                {" We build fast, secure, and scalable online stores with flawless UX "}
              </div>
              {" "}
              <div className="flex relative z-2 p-[15.3px] rounded-tl-[15.3px] rounded-tr-[15.3px] flex-col justify-between gap-[0.475rem] aspect-square bg-color-003 shadow-[var(--color-004)_0px_0px_30px_0px,var(--clr-0)_0px_-4px_4px_0px_inset] max-md:p-[0.85rem] max-md:rounded-tl-[13.6px] max-md:rounded-tr-[13.6px] max-md:gap-[0.425rem] md:max-lg:-mx-7 md:max-lg:p-3.5 md:max-lg:rounded-tl-[14px] md:max-lg:rounded-tr-[14px] md:max-lg:gap-[0.4375rem] 2xl:p-4.5 2xl:rounded-tl-[18px] 2xl:rounded-tr-[18px] 2xl:gap-[0.5625rem]">
                <div className="flex gap-0.5 max-md:gap-[0.2125rem] md:max-lg:gap-[3.5px] 2xl:gap-[2.3px]">
                  <div className="flex py-[11.5px] px-[15.3px] rounded-lg justify-start items-center flex-1 bg-background shadow-[var(--surface-2)_-2px_-2px_6px_0px] max-md:py-[0.425rem] max-md:px-[0.85rem] max-md:rounded-[6.8px] md:max-lg:py-[5.3px] md:max-lg:px-[0.4375rem] md:max-lg:rounded-[7px] md:max-lg:text-[0.6875rem] 2xl:py-[13.5px] 2xl:px-4.5 2xl:rounded-[9px]">
                    {" "}
                  </div>
                  {" "}
                  <div className="w-[41.3px] flex p-[0.475rem] rounded-lg justify-center items-center bg-background shadow-[var(--surface-2)_-2px_-2px_6px_0px] max-md:w-7 max-md:p-[0.2125rem] max-md:rounded-[6.8px] md:max-lg:w-[1.4375rem] md:max-lg:p-[3.5px] md:max-lg:rounded-[7px] 2xl:w-[3.0375rem] 2xl:p-[0.5625rem] 2xl:rounded-[9px]">
                    <img className="w-[0.9375rem] h-[0.9375rem] block max-w-full shrink-0 overflow-clip object-contain aspect-square align-middle max-md:w-3.5 max-md:h-3.5 md:max-lg:w-[0.6875rem] md:max-lg:h-[0.6875rem] 2xl:w-4.5 2xl:h-4.5" data-component="image" alt="" src="/assets/cloned/svg/f6785bc0b062.svg" />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="flex justify-between text-muted-foreground text-[0.75rem] max-md:[font-size:inherit] md:max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                  <div className="flex items-center gap-[0.475rem] max-md:gap-[0.425rem] md:max-lg:gap-[5.3px] 2xl:gap-[0.5625rem]">
                    <div className="w-[11.5px] block rounded-xs overflow-hidden aspect-square bg-border max-md:w-3 md:max-lg:w-[0.55rem] 2xl:w-[13.5px]" />
                    {" "}
                    <div className="h-full block">
                      Type
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="flex items-center gap-[0.475rem] max-md:gap-[0.425rem] md:max-lg:gap-[5.3px] 2xl:gap-[0.5625rem]">
                    <div className="w-[11.5px] block rounded-xs overflow-hidden aspect-square bg-border max-md:w-3 md:max-lg:w-[0.55rem] 2xl:w-[13.5px]" />
                    {" "}
                    <div className="h-full block">
                      Price
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="flex items-center gap-[0.475rem] max-md:gap-[0.425rem] md:max-lg:gap-[5.3px] 2xl:gap-[0.5625rem]">
                    <div className="w-[11.5px] block rounded-xs overflow-hidden aspect-square bg-border max-md:w-3 md:max-lg:w-[0.55rem] 2xl:w-[13.5px]">
                      <div className="h-full block p-0.5 bg-foreground max-md:p-[1.7px] 2xl:p-[2.3px]">
                        <div className="h-full block rounded-[100%] bg-background" />
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className="h-full block">
                      Color
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="flex items-center gap-[0.475rem] max-md:gap-[0.425rem] md:max-lg:gap-[5.3px] 2xl:gap-[0.5625rem]">
                    <div className="w-[11.5px] block rounded-xs overflow-hidden aspect-square bg-border max-md:w-3 md:max-lg:w-[0.55rem] 2xl:w-[13.5px]" />
                    {" "}
                    <div className="h-full block">
                      Rating
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="grid gap-[11.5px] [grid-auto-columns:1fr] grid-cols-3 grid-rows-2 max-md:gap-[0.425rem] md:max-lg:gap-[0.4375rem] 2xl:gap-[13.5px]">
                  {logos.map((d, i) => <Logo key={i} d={d} />)}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div className="grid relative pt-[1.9125rem] px-[1.9125rem] rounded-[15.3px] gap-[15.3px] [grid-auto-columns:1fr] overflow-hidden bg-color-001 grid-cols-1 max-md:pt-[27.1px] max-md:px-[27.1px] max-md:rounded-[13.6px] max-md:gap-[0.425rem] md:max-lg:pt-7 md:max-lg:px-7 md:max-lg:rounded-[14px] md:max-lg:gap-3.5 2xl:pt-9 2xl:px-9 2xl:rounded-[18px] 2xl:gap-4.5" data-ditto-id="style-div-12">
              <h3 className="block relative z-2 text-[1.4375rem] font-semibold leading-[1.5625rem] max-md:text-[1.0625rem] max-lg:leading-[1.1875rem] md:max-lg:h-[2.8875rem] md:max-lg:text-lg 2xl:text-[1.6875rem] 2xl:leading-[1.875rem]" data-component="heading">
                Digital Marketing
              </h3>
              {" "}
              <div className="block relative z-2 text-muted-foreground max-md:mb-[27.1px]">
                {" We drive growth with SEO, paid ads, and conversion‑focused content "}
              </div>
              {" "}
              <div className="flex relative z-2 p-[15.3px] rounded-tl-[15.3px] rounded-tr-[15.3px] justify-center items-stretch overflow-hidden aspect-square bg-color-003 shadow-[var(--color-004)_0px_0px_30px_0px,var(--clr-0)_0px_-4px_4px_0px_inset] max-md:p-[0.85rem] max-md:rounded-tl-[13.6px] max-md:rounded-tr-[13.6px] md:max-lg:p-3.5 md:max-lg:rounded-tl-[14px] md:max-lg:rounded-tr-[14px] 2xl:p-4.5 2xl:rounded-tl-[18px] 2xl:rounded-tr-[18px]" data-ditto-id="style-div-13">
                <div className="w-full grid gap-[11.5px] grid-cols-[275.2px] [grid-auto-rows:1fr] max-md:gap-2.5 max-md:grid-cols-[266.5px] md:max-lg:gap-[10.5px] md:max-lg:grid-cols-[155px] 2xl:gap-[13.5px] 2xl:grid-cols-[324px]" aria-hidden="true">
                  <div className="border border-solid border-color-002 grid py-3 px-3.5 rounded-[13.8px] items-center gap-y-[6.9px] grid-cols-[165.359px_80.3438px] shadow-[var(--surface-2)_-2px_-2px_6px_0px,var(--clr-10)_0px_8px_22px_-14px] max-md:py-[10.9px] max-md:px-3 max-md:rounded-xl max-md:gap-y-1.5 max-md:grid-cols-[170.844px_69.25px] md:max-lg:py-[0.7rem] md:max-lg:px-[0.7875rem] md:max-lg:rounded-[12.6px] md:max-lg:gap-y-[6.3px] md:max-lg:grid-cols-[57px_70.7812px] 2xl:py-[0.9rem] 2xl:px-4 2xl:rounded-2xl 2xl:gap-y-2 2xl:grid-cols-[197.031px_92.5938px] hover:shadow-[var(--surface-2)_-2px_-2px_8px_0px,var(--clr-20)_0px_10px_24px_-16px] hover:transform-[matrix(1,0,0,1,0,-1)]" style={{ backgroundImage: "linear-gradient(var(--surface-2), var(--surface-2))" }}>
                    <div className="block col-start-1 text-[0.9375rem] font-semibold max-lg:text-[0.8125rem] 2xl:text-[1.0625rem]">
                      Define target audience
                    </div>
                    {" "}
                    <div className="block col-start-2 text-muted-foreground text-[0.75rem] max-md:text-[0.625rem] md:max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                      Jan 3, 2026
                    </div>
                    {" "}
                    <div className="grid gap-[0.3375rem] col-span-full grid-cols-1 grid-rows-2 max-md:gap-[4.7px] md:max-lg:gap-[0.3125rem] 2xl:gap-[6.3px]">
                      <span className="h-[6.9px] block rounded-[999px] max-md:h-1.5 md:max-lg:h-[6.3px] 2xl:h-2" style={{ backgroundImage: "linear-gradient(90deg, var(--clr-16), var(--clr-17))" }} />
                      {" "}
                      <span className="h-[6.9px] block rounded-[999px] max-md:h-1.5 md:max-lg:h-[6.3px] 2xl:h-2" style={{ backgroundImage: "linear-gradient(90deg, var(--clr-16), var(--clr-17))" }} />
                      {" "}
                    </div>
                    {" "}
                    <div className="flex gap-[0.3375rem] col-start-1 max-md:gap-[4.7px] md:max-lg:gap-[0.3125rem] 2xl:gap-[6.3px]">
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                    </div>
                    {" "}
                    <div className="border border-solid border-color-002 block py-1 px-[0.575rem] rounded-[999px] col-start-2 text-[0.75rem] bg-clr-19 max-md:py-[0.2125rem] max-md:px-2 max-md:text-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.525rem] md:max-lg:text-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[0.675rem] 2xl:text-[0.875rem]">
                      Completed
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="border border-solid border-color-002 grid py-3 px-3.5 rounded-[13.8px] items-center gap-y-[6.9px] grid-cols-[164.359px_81.3438px] shadow-[var(--surface-2)_-2px_-2px_6px_0px,var(--clr-10)_0px_8px_22px_-14px] max-md:py-[10.9px] max-md:px-3 max-md:rounded-xl max-md:gap-y-1.5 max-md:grid-cols-[167.844px_72.25px] md:max-lg:py-[0.7rem] md:max-lg:px-[0.7875rem] md:max-lg:rounded-[12.6px] md:max-lg:gap-y-[6.3px] md:max-lg:grid-cols-[59px_68.7812px] 2xl:py-[0.9rem] 2xl:px-4 2xl:rounded-2xl 2xl:gap-y-2 2xl:grid-cols-[194.031px_95.5938px] hover:shadow-[var(--surface-2)_-2px_-2px_8px_0px,var(--clr-20)_0px_10px_24px_-16px] hover:transform-[matrix(1,0,0,1,0,-1)]" style={{ backgroundImage: "linear-gradient(var(--surface-2), var(--surface-2))" }}>
                    <div className="block col-start-1 text-[0.9375rem] font-semibold max-lg:text-[0.8125rem] 2xl:text-[1.0625rem]">
                      Create campaign content
                    </div>
                    {" "}
                    <div className="block col-start-2 text-muted-foreground text-[0.75rem] max-md:text-[0.625rem] md:max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                      Jan 7, 2026
                    </div>
                    {" "}
                    <div className="grid gap-[0.3375rem] col-span-full grid-cols-1 grid-rows-2 max-md:gap-[4.7px] md:max-lg:gap-[0.3125rem] 2xl:gap-[6.3px]">
                      <span className="h-[6.9px] block rounded-[999px] max-md:h-1.5 md:max-lg:h-[6.3px] 2xl:h-2" style={{ backgroundImage: "linear-gradient(90deg, var(--clr-16), var(--clr-17))" }} />
                      {" "}
                      <span className="h-[6.9px] block rounded-[999px] max-md:h-1.5 md:max-lg:h-[6.3px] 2xl:h-2" style={{ backgroundImage: "linear-gradient(90deg, var(--clr-16), var(--clr-17))" }} />
                      {" "}
                    </div>
                    {" "}
                    <div className="flex gap-[0.3375rem] col-start-1 max-md:gap-[4.7px] md:max-lg:gap-[0.3125rem] 2xl:gap-[6.3px]">
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                    </div>
                    {" "}
                    <div className="border border-dashed border-color-002 block py-1 px-[0.575rem] rounded-[999px] col-start-2 text-[0.75rem] bg-color-006 max-md:py-[0.2125rem] max-md:px-2 max-md:text-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.525rem] md:max-lg:text-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[0.675rem] 2xl:text-[0.875rem]">
                      In progress
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="border border-solid border-color-002 grid py-3 px-3.5 rounded-[13.8px] items-center gap-y-[6.9px] grid-cols-[171.359px_74.3438px] shadow-[var(--surface-2)_-2px_-2px_6px_0px,var(--clr-10)_0px_8px_22px_-14px] max-md:py-[10.9px] max-md:px-3 max-md:rounded-xl max-md:gap-y-1.5 max-md:grid-cols-[174.844px_65.25px] md:max-lg:py-[0.7rem] md:max-lg:px-[0.7875rem] md:max-lg:rounded-[12.6px] md:max-lg:gap-y-[6.3px] md:max-lg:grid-cols-[60px_67.7812px] 2xl:py-[0.9rem] 2xl:px-4 2xl:rounded-2xl 2xl:gap-y-2 2xl:grid-cols-[203.031px_86.5938px]" style={{ backgroundImage: "linear-gradient(var(--surface-2), var(--surface-2))" }}>
                    <div className="block col-start-1 text-[0.9375rem] font-semibold max-lg:text-[0.8125rem] 2xl:text-[1.0625rem]">
                      Launch paid ads campaign
                    </div>
                    {" "}
                    <div className="block col-start-2 text-muted-foreground text-[0.75rem] max-md:text-[0.625rem] md:max-lg:text-[0.6875rem] 2xl:text-[0.875rem]">
                      Jan 12, 2026
                    </div>
                    {" "}
                    <div className="grid gap-[0.3375rem] col-span-full grid-cols-1 grid-rows-2 max-md:gap-[4.7px] md:max-lg:gap-[0.3125rem] 2xl:gap-[6.3px]">
                      <span className="h-[6.9px] block rounded-[999px] max-md:h-1.5 md:max-lg:h-[6.3px] 2xl:h-2" style={{ backgroundImage: "linear-gradient(90deg, var(--clr-16), var(--clr-17))" }} />
                      {" "}
                      <span className="h-[6.9px] block rounded-[999px] max-md:h-1.5 md:max-lg:h-[6.3px] 2xl:h-2" style={{ backgroundImage: "linear-gradient(90deg, var(--clr-16), var(--clr-17))" }} />
                      {" "}
                    </div>
                    {" "}
                    <div className="flex gap-[0.3375rem] col-start-1 max-md:gap-[4.7px] md:max-lg:gap-[0.3125rem] 2xl:gap-[6.3px]">
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                      <span className="w-3 h-3 block rounded-[999px] shadow-[var(--color-005)_0px_0px_0px_1px] max-md:w-[0.675rem] max-md:h-[0.675rem] md:max-lg:w-[0.7rem] md:max-lg:h-[0.7rem] 2xl:w-[0.9rem] 2xl:h-[0.9rem]" style={{ backgroundImage: "radial-gradient(closest-side, var(--foreground), var(--clr-18))" }} />
                      {" "}
                    </div>
                    {" "}
                    <div className="border border-solid border-color-005 block py-1 px-[0.575rem] rounded-[999px] col-start-2 text-muted-foreground text-[0.75rem] bg-color-006 max-md:py-[0.2125rem] max-md:px-2 max-md:text-[0.625rem] md:max-lg:py-[3.5px] md:max-lg:px-[0.525rem] md:max-lg:text-[0.6875rem] 2xl:py-[4.5px] 2xl:px-[0.675rem] 2xl:text-[0.875rem]">
                      Upcoming
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
