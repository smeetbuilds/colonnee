import Tile3, { type Tile3Data } from "../components/tile3";
import Tile4, { type Tile4Data } from "../components/tile4";
import Icon4 from "../svgs/svg-icon4";
import { Tile3_cids, Tile4_cids } from "../_cids";
import { Tile3_styles } from "../_styles";
import { ctaSectionContent } from "../content";
const Tile3_data: Tile3Data[] = [
    { id: "w-node-_8626d076-5ffc-2ff0-e9af-525ee4d2ac77-e4d2ac60", id2: "fullName", name: "fullName", type: "text", htmlFor: "fullName", text: "Full Name" },
    { id: "w-node-_8626d076-5ffc-2ff0-e9af-525ee4d2ac7b-e4d2ac60", id2: "email", name: "email", type: "email", htmlFor: "email", text: "Email" },
    { id: "w-node-_8626d076-5ffc-2ff0-e9af-525ee4d2ac7f-e4d2ac60", id2: "phone", name: "phone", type: "tel", htmlFor: "phone", text: "Phone Number (optional)" },
    { id: "w-node-_8626d076-5ffc-2ff0-e9af-525ee4d2ac7f-e4d2ac61", id2: "company", name: "company", type: "text", htmlFor: "company", text: "Company Name (optional)" }
];
const Tile4_data: Tile4Data[] = [
    { value: "", text: "Select a service..." },
    { value: "Landing Page", text: "Landing Page" },
    { value: "Full-Stack Solutions", text: "Full-Stack Solutions" },
    { value: "AI Automation", text: "AI Automation" },
    { value: "Multiple Services", text: "Multiple Services" },
    { value: "Not Sure Yet", text: "Not Sure Yet" }
];
/** Cta section. */
export default function CtaSection({ tile3Data = Tile3_data, tile4Data = Tile4_data, content = ctaSectionContent } = {}) {
  return (
    <section className="block" data-cid="n980" id="form">
      <div className="block py-[61.1px] px-[57.3px] max-md:py-[40.7px] max-md:px-[0.85rem] md:max-lg:py-14 md:max-lg:px-7 2xl:py-18 2xl:px-[67.5px]" data-cid="n981">
        <div className="flex max-w-[71.6625rem] mx-auto flex-col max-md:max-w-[63.5875rem] md:max-lg:max-w-262.5 2xl:max-w-337.5" data-cid="n982">
          <div className="flex justify-center items-center gap-[15.3px] max-md:gap-[0.85rem] md:max-lg:gap-3.5 2xl:gap-4.5" data-cid="n983">
            <h2 className="block font-semibold whitespace-nowrap text-nowrap max-lg:text-sm max-md:leading-[1rem] md:max-lg:leading-[1.0625rem]" data-cid="n984" data-component="heading">
              {content.title}
            </h2>
            {" "}
            <div className="w-full h-px block" style={{ backgroundImage: "linear-gradient(270deg, var(--background), var(--clr-1))" }} data-cid="n985" />
            {" "}
          </div>
          {" "}
          <div className="block pt-[122.3px] max-md:pt-[40.7px] md:max-lg:pt-21 2xl:pt-36" data-cid="n986" />
          {" "}
          <div className="block" data-cid="n987">
            <div className="block" data-cid="n988">
              <form className="flex relative p-[1.9125rem] rounded-[15.3px] flex-col items-start bg-color-001 max-md:p-[27.1px] max-md:rounded-[13.6px] md:max-lg:p-7 md:max-lg:rounded-[14px] 2xl:p-9 2xl:rounded-[18px]" data-cid="n989" aria-label="Email Form" id="contact-form" name="email-form">
                <div className="grid self-stretch gap-[1.4375rem] [grid-template-areas:'Area_Area-4'_'Area-2_Area-4'_'Area-3_Area-4'] [grid-auto-columns:1fr] grid-cols-2 max-md:gap-[0.85rem] max-md:[grid-template-areas:'Area'_'Area-2'_'Area-3'_'Area-4'] max-md:grid-cols-1 md:max-lg:gap-3.5 2xl:gap-[1.6875rem]" data-cid="n990">
                  {tile3Data.map((d, i) => <Tile3 key={i} d={d} cids={Tile3_cids[i]} styles={Tile3_styles[i]} />)}
                  {" "}
                  <div className="block relative" data-cid="n1003" id="w-node-_8626d076-5ffc-2ff0-e9af-525ee4d2ac7f-e4d2ac62">
                    <select className="w-full h-19 min-h-[4.775rem] border border-solid border-color-001 block pt-[2.15rem] pb-[11.5px] px-[15.3px] rounded-lg items-center align-middle leading-5 whitespace-pre text-nowrap bg-background shadow-[var(--surface-2)_0px_0px_5px_0px] cursor-default max-md:h-17 max-md:min-h-[4.2375rem] max-md:pt-[30.5px] max-md:pb-2.5 max-md:px-[0.85rem] max-md:rounded-[6.8px] max-lg:text-sm max-md:leading-[1.0625rem] md:max-lg:h-17.5 md:max-lg:min-h-17.5 md:max-lg:pt-[31.5px] md:max-lg:pb-[10.5px] md:max-lg:px-3.5 md:max-lg:rounded-[7px] md:max-lg:leading-4.5 2xl:h-22.5 2xl:min-h-22.5 2xl:pt-[40.5px] 2xl:pb-[13.5px] 2xl:px-4.5 2xl:rounded-[9px] 2xl:leading-5.5 focus:border-clr-24 focus:border-0" data-cid="n1004" data-component="select" id="service" name="service">
                      {tile4Data.map((d, i) => <Tile4 key={i} d={d} cids={Tile4_cids[i]} />)}
                    </select>
                    {" "}
                    <label className="h-[18.3px] block absolute top-[0.475rem] right-[25.125rem] left-[15.3px] text-muted-foreground text-[0.75rem] cursor-default max-md:h-[14.3px] max-md:top-[0.425rem] max-md:right-[11.1875rem] max-md:left-[0.85rem] max-md:text-[0.625rem] md:max-lg:h-[14.7px] md:max-lg:top-[0.4375rem] md:max-lg:right-[12.8125rem] md:max-lg:left-3.5 md:max-lg:text-[0.6875rem] 2xl:h-[1.35rem] 2xl:top-[0.5625rem] 2xl:right-[474.5px] 2xl:left-4.5 2xl:text-[0.875rem]" data-cid="n1011" htmlFor="service">
                      Service Interested In
                    </label>
                    {" "}
                  </div>
                  {" "}
                  <div className="block relative [grid-column-start:Area-4] [grid-column-end:Area-4] [grid-row-start:Area-4] [grid-row-end:Area-4]" data-cid="n1012" id="w-node-_8626d076-5ffc-2ff0-e9af-525ee4d2ac83-e4d2ac60">
                    <textarea className="w-full h-[17.1875rem] min-h-[4.775rem] border border-solid border-color-001 block pt-[2.15rem] pb-[11.5px] px-[15.3px] rounded-lg overflow-auto align-middle leading-[1.375rem] whitespace-pre-wrap [overflow-wrap:break-word] bg-background shadow-[var(--surface-2)_0px_0px_5px_0px] cursor-text max-md:h-34 max-md:min-h-[8.475rem] max-md:pt-[30.5px] max-md:pb-2.5 max-md:px-[0.85rem] max-md:rounded-[6.8px] max-lg:text-sm max-md:leading-[1.1875rem] md:max-lg:h-59.5 md:max-lg:min-h-17.5 md:max-lg:pt-[31.5px] md:max-lg:pb-[10.5px] md:max-lg:px-3.5 md:max-lg:rounded-[7px] md:max-lg:leading-5 2xl:h-81 2xl:min-h-22.5 2xl:pt-[40.5px] 2xl:pb-[13.5px] 2xl:px-4.5 2xl:rounded-[9px] 2xl:leading-[1.625rem] focus:border-clr-24 focus:border-0 focus:transform-[matrix(1.001,0,0,1.001,0,0)]" data-cid="n1013" data-component="textarea" id="projectDetails" name="projectDetails" />
                    <label className="h-[18.3px] block absolute top-[0.475rem] right-[27.25rem] left-[15.3px] text-muted-foreground text-[0.75rem] cursor-default max-md:h-[14.3px] max-md:top-[0.425rem] max-md:right-[13.125rem] max-md:left-[0.85rem] max-md:text-[0.625rem] md:max-lg:h-[14.7px] md:max-lg:top-[0.4375rem] md:max-lg:right-[14.6875rem] md:max-lg:left-3.5 md:max-lg:text-[0.6875rem] 2xl:h-[1.35rem] 2xl:top-[0.5625rem] 2xl:right-[514.5px] 2xl:left-4.5 2xl:text-[0.875rem]" data-cid="n1014" htmlFor="projectDetails">
                      Project Details
                    </label>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="w-full block pt-[1.9125rem] max-md:pt-[20.3px] md:max-lg:pt-[1.3125rem] 2xl:pt-9" data-cid="n1015" />
                {" "}
                <label className="flex items-center gap-[15.3px] font-medium cursor-default max-md:gap-[0.85rem] md:max-lg:gap-3.5 2xl:gap-4.5 before:content-['_'] before:table before:w-0 before:h-0 before:text-foreground before:text-[0.9375rem] before:font-medium before:leading-[1.125rem] max-lg:before:text-xs max-md:before:leading-[0.875rem] md:max-lg:before:leading-[0.9375rem] 2xl:before:text-lg 2xl:before:leading-[1.375rem] after:content-['_'] after:table after:w-0 after:h-0 after:text-foreground after:text-[0.9375rem] after:font-medium after:leading-[1.125rem] max-lg:after:text-xs max-md:after:leading-[0.875rem] md:max-lg:after:leading-[0.9375rem] 2xl:after:text-lg 2xl:after:leading-[1.375rem]" data-cid="n1016">
                  <div className="w-[15.3px] h-[15.3px] flex float-left ml-[-15.3px] rounded-[100%] justify-center items-center aspect-square leading-5 bg-background shadow-[var(--surface-2)_0px_0px_5px_0px] cursor-pointer max-md:w-[0.85rem] max-md:h-[0.85rem] max-md:-ml-[0.85rem] max-lg:leading-4 md:max-lg:w-3.5 md:max-lg:h-3.5 md:max-lg:-ml-3.5 2xl:w-4.5 2xl:h-4.5 2xl:-ml-4.5 2xl:leading-5.5" data-cid="n1017" />
                  {" "}
                  <span className="w-[87%] block text-[0.8125rem] font-normal cursor-pointer max-md:w-[70%] max-lg:[font-size:inherit] 2xl:text-[1rem]" data-cid="n1018" htmlFor="checkbox">
                    I consent to the processing of my personal data.
                  </span>
                </label>
                {" "}
                <div className="w-0 h-[45.9px] block pt-[45.9px] max-md:h-[20.3px] max-md:pt-[20.3px] md:max-lg:h-[2.1875rem] md:max-lg:pt-[2.1875rem] 2xl:h-13.5 2xl:pt-13.5" data-cid="n1019" />
                {" "}
                <div className="flex justify-between self-stretch max-md:flex-wrap max-md:gap-[0.85rem]" data-cid="n1020">
                  <div className="w-[6.2375rem] block p-[0.475rem] rounded-[15.3px] shrink-0 bg-color-003 shadow-[var(--surface-2)_1px_1px_1px_0px_inset] max-md:w-[83.7px] max-md:p-[0.425rem] max-md:rounded-[13.6px] md:max-lg:w-21.5 md:max-lg:p-[0.4375rem] md:max-lg:rounded-[14px] 2xl:w-[7.3125rem] 2xl:p-[0.5625rem] 2xl:rounded-[18px]" data-cid="n1021">
                    <div className="h-full flex p-0.5 rounded-[9.6px] self-stretch bg-background shadow-[var(--clr-0)_2px_2px_4px_0px,var(--surface-2)_-1px_-1px_2px_0px] max-md:rounded-[8.5px] md:max-lg:rounded-[8.8px] 2xl:rounded-[11.3px]" data-cid="n1022">
                      <input className="w-auto h-[2.5625rem] block py-[11.5px] px-[15.3px] rounded-lg overflow-clip text-clr-7 text-center whitespace-pre text-nowrap bg-background shadow-[var(--surface-2)_1px_1px_1px_0px_inset] cursor-pointer max-md:h-[2.1875rem] max-md:py-2.5 max-md:px-[0.85rem] max-md:rounded-[6.8px] md:max-lg:h-9 md:max-lg:py-[10.5px] md:max-lg:px-3.5 md:max-lg:rounded-[7px] 2xl:h-[3.0625rem] 2xl:py-[13.5px] 2xl:px-4.5 2xl:rounded-[9px] hover:shadow-[var(--clr-0)_-2.99537px_-2.99537px_4.99537px_0px_inset,var(--clr-0)_2.99652px_2.99652px_4.99421px_0px_inset,var(--surface-2)_0.998841px_0.998841px_0.998841px_0px_inset] focus:transform-[matrix(1.001,0,0,1.001,0,0)]" style={{ backgroundImage: "linear-gradient(315deg, var(--color-003), var(--color-003))" }} data-cid="n1023" data-component="button" type="submit" value="Submit" />
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  <div className="w-[9.1125rem] block p-[0.475rem] rounded-[15.3px] shrink-0 bg-color-003 shadow-[var(--surface-2)_1px_1px_1px_0px_inset] max-md:w-[125.7px] max-md:p-[0.425rem] max-md:rounded-[13.6px] md:max-lg:w-[8.175rem] md:max-lg:p-[0.4375rem] md:max-lg:rounded-[14px] 2xl:w-[10.725rem] 2xl:p-[0.5625rem] 2xl:rounded-[18px]" data-cid="n1024">
                    <div className="h-full flex justify-start items-center gap-[0.475rem] max-md:gap-[0.425rem] md:max-lg:gap-[0.4375rem] 2xl:gap-[0.5625rem]" data-cid="n1025">
                      <div className="flex p-0.5 rounded-[9.6px] self-stretch bg-background shadow-[var(--clr-0)_2px_2px_4px_0px,var(--surface-2)_-1px_-1px_2px_0px] max-md:rounded-[8.5px] md:max-lg:rounded-[8.8px] 2xl:rounded-[11.3px]" data-cid="n1026">
                        <a className="block max-w-full py-[11.5px] px-[15.3px] rounded-lg text-center bg-background shadow-[var(--surface-2)_1px_1px_1px_0px_inset] cursor-pointer max-md:py-2.5 max-md:px-[0.85rem] max-md:rounded-[6.8px] md:max-lg:py-[10.5px] md:max-lg:px-3.5 md:max-lg:rounded-[7px] 2xl:py-[13.5px] 2xl:px-4.5 2xl:rounded-[9px] hover:shadow-[var(--clr-0)_-2.9995px_-2.9995px_4.9995px_0px_inset,var(--clr-0)_2.99963px_2.99963px_4.99938px_0px_inset,var(--surface-2)_0.999876px_0.999876px_0.999876px_0px_inset]" style={{ backgroundImage: "linear-gradient(315deg, var(--color-003), var(--color-003))" }} data-cid="n1027" data-component="link" href={content.actions[0].href}>
                          <div className="h-full block whitespace-nowrap" data-cid="n1028">
                            {content.actions[0].label}
                          </div>
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className="flex p-0.5 rounded-[9.6px] self-stretch bg-background shadow-[var(--clr-0)_2px_2px_4px_0px,var(--surface-2)_-1px_-1px_2px_0px] max-md:rounded-[8.5px] md:max-lg:rounded-[8.8px] 2xl:rounded-[11.3px]" data-cid="n1029">
                        <a className="w-full flex max-w-full p-[0.475rem] rounded-lg justify-center items-center text-center bg-background shadow-[var(--surface-2)_1px_1px_1px_0px_inset] cursor-pointer max-md:p-[0.425rem] max-md:rounded-[6.8px] md:max-lg:p-[0.4375rem] md:max-lg:rounded-[7px] 2xl:p-[0.5625rem] 2xl:rounded-[9px] hover:shadow-[var(--clr-0)_-2.99951px_-2.99951px_4.99951px_0px_inset,var(--clr-0)_2.99963px_2.99963px_4.99939px_0px_inset,var(--surface-2)_0.999878px_0.999878px_0.999878px_0px_inset]" style={{ backgroundImage: "linear-gradient(315deg, var(--color-003), var(--color-003))" }} data-cid="n1030" data-component="link" aria-label="Follow Aahav Labs on Instagram" href="https://instagram.com/aahav.labs" target="_blank">
                          <Icon4 cid={"n1031"} />
                        </a>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
              </form>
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
