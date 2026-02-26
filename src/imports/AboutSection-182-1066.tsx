import svgPaths from "./svg-a0gnyfl6es";

function Container() {
  return <div className="absolute bg-[rgba(0,184,219,0.1)] blur-3xl filter left-[383.5px] opacity-[0.988] rounded-[3.35544e+07px] size-[384px] top-[275.98px]" data-name="Container" />;
}

function Container1() {
  return <div className="absolute bg-[rgba(173,70,255,0.1)] blur-3xl filter left-[766.5px] opacity-[0.512] rounded-[3.35544e+07px] size-[384px] top-[168.02px]" data-name="Container" />;
}

function Container2() {
  return <div className="absolute left-[367px] rounded-[3.35544e+07px] size-[800px] top-[14px]" data-name="Container" />;
}

function Container3() {
  return (
    <div className="absolute h-[828px] left-0 overflow-clip top-0 w-[1534px]" data-name="Container">
      <Container />
      <Container1 />
      <Container2 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-start left-0 top-0 w-[1280px]" data-name="Paragraph">
      <p className="basis-0 font-['Arial:Regular',sans-serif] grow leading-[28px] min-h-px min-w-px not-italic relative shrink-0 text-[#00d3f2] text-[20px] text-center tracking-[1px] uppercase">Sobre Nosotros</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[40px] left-[192px] top-[36px] w-[896px]" data-name="Heading 2">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[40px] left-[448.23px] not-italic text-[36px] text-center text-nowrap text-white top-[-3px] translate-x-[-50%] whitespace-pre">Aliados estratégicos en la transformación organizacional</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[76px] left-0 top-0 w-[1280px]" data-name="Container">
      <Paragraph />
      <Heading />
    </div>
  );
}

function Container5() {
  return <div className="absolute blur-2xl filter left-0 opacity-60 rounded-[3.35544e+07px] size-[64px] top-0" data-name="Container" />;
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d="M13.3333 16H18.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M13.3333 10.6667H18.6667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1188a00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p15a2c80} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p343cd80} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-0 rounded-[3.35544e+07px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[64px] top-0" data-name="Button">
      <Icon />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute left-[218px] size-[64px] top-[-26px]" data-name="Container">
      <Container5 />
      <Button />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute left-[326px] rounded-[3.35544e+07px] size-[500px] top-[50px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(0,184,219,0.3)] border-solid inset-0 pointer-events-none rounded-[3.35544e+07px]" />
      <Container6 />
    </div>
  );
}

function Container8() {
  return <div className="absolute blur-2xl filter left-0 opacity-60 rounded-[3.35544e+07px] size-[64px] top-0" data-name="Container" />;
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p164a70f0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p15233080} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p12066d00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p3ae72800} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M16 16V10.6667" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-0 rounded-[3.35544e+07px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[64px] top-0" data-name="Button">
      <Icon1 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute left-[-26px] size-[64px] top-[272px]" data-name="Container">
      <Container8 />
      <Button1 />
    </div>
  );
}

function Container10() {
  return <div className="absolute blur-2xl filter left-0 opacity-60 rounded-[3.35544e+07px] size-[64px] top-0" data-name="Container" />;
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p1dee4500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p1fa92f00} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p230c5e00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-0 rounded-[3.35544e+07px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[64px] top-0" data-name="Button">
      <Icon2 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute left-[413px] size-[64px] top-[277px]" data-name="Container">
      <Container10 />
      <Button2 />
    </div>
  );
}

function Container12() {
  return <div className="absolute blur-2xl filter left-0 opacity-60 rounded-[3.35544e+07px] size-[64px] top-0" data-name="Container" />;
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p8f03b40} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p3fb33600} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-0 rounded-[3.35544e+07px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[64px] top-0" data-name="Button">
      <Icon3 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute left-[203px] size-[64px] top-[429px]" data-name="Container">
      <Container12 />
      <Button3 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute left-[351px] rounded-[3.35544e+07px] size-[450px] top-[75px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(0,184,219,0.1)] border-solid inset-0 pointer-events-none rounded-[3.35544e+07px]" />
      <Container9 />
      <Container11 />
      <Container13 />
    </div>
  );
}

function Container15() {
  return <div className="absolute blur-2xl filter left-0 opacity-60 rounded-[3.35544e+07px] size-[64px] top-0" data-name="Container" />;
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d="M10.6667 2.66667V8" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M21.3333 2.66667V8" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.p8d31b00} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M4 13.3333H28" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-[16px] rounded-[3.35544e+07px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[64px] top-[20px]" data-name="Button">
      <Icon4 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute left-[701px] size-[64px] top-[83px]" data-name="Container">
      <Container15 />
      <Button4 />
    </div>
  );
}

function Container17() {
  return <div className="absolute blur-2xl filter left-0 opacity-60 rounded-[3.35544e+07px] size-[64px] top-0" data-name="Container" />;
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Icon">
          <path d={svgPaths.p1e7d8500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M26.6667 2.66667V8" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d="M29.3333 5.33333H24" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
          <path d={svgPaths.pecb2400} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-0 rounded-[3.35544e+07px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-[64px] top-0" data-name="Button">
      <Icon5 />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute left-[366px] size-[64px] top-[102px]" data-name="Container">
      <Container17 />
      <Button5 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[40px] left-[448px] top-[340px] w-[256px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[128.31px] not-italic text-[#00d3f2] text-[14px] text-center top-[-2px] translate-x-[-50%] w-[255px]">Haz click en cualquier icono para ver más información</p>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Icon">
          <path d={svgPaths.p32b68b80} id="Vector" stroke="var(--stroke-0, #00D3F2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
          <path d="M33.3333 3.33333V10" id="Vector_2" stroke="var(--stroke-0, #00D3F2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
          <path d="M36.6667 6.66667H30" id="Vector_3" stroke="var(--stroke-0, #00D3F2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
          <path d={svgPaths.p96f6a80} id="Vector_4" stroke="var(--stroke-0, #00D3F2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute box-border content-stretch flex items-center justify-center left-[536px] p-px rounded-[3.35544e+07px] size-[80px] top-[260px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(0,184,219,0.3)] border-solid inset-0 pointer-events-none rounded-[3.35544e+07px]" />
      <Icon6 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute h-[600px] left-[64px] top-[100px] w-[1152px]" data-name="Container">
      <Container7 />
      <Container14 />
      <Container16 />
      <Container18 />
      <Paragraph1 />
      <Container19 />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute h-[700px] left-[127px] top-[64px] w-[1280px]" data-name="Container">
      <Container4 />
      <Container20 />
    </div>
  );
}

export default function AboutSection() {
  return (
    <div className="bg-gradient-to-b from-[#000000] relative size-full to-[#000000] via-50% via-[#101828]" data-name="AboutSection">
      <Container3 />
      <Container21 />
    </div>
  );
}