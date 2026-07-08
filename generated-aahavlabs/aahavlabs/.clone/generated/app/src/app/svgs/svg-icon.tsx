export default function Icon({ cid }: { cid?: string }) {
  return (
    <svg className="w-auto h-[0.6875rem] block overflow-hidden aspect-square max-md:h-2.5 2xl:h-3.5" data-component="icon" fill="none" viewBox="0 0 12 10" width="100%" xmlns="http://www.w3.org/2000/svg" data-w-id="2b43484f-3909-2b9c-25fe-ff0188f97f47" data-cid={cid}>
      <path d="M6.59214 0.913176C7.82926 -0.304443 9.83494 -0.304341 11.0721 0.913176C12.3093 2.13089 12.3093 4.10498 11.0721 5.32272L6.54439 9.78011C6.39428 9.92785 6.19711 10.0006 6.00038 10C5.80352 10.0007 5.60657 9.92792 5.45636 9.78011L0.927765 5.32272C-0.30917 4.10497 -0.30934 2.13083 0.927765 0.913176C2.16487 -0.304474 4.17055 -0.30431 5.40776 0.913176L5.99952 1.49563L6.59214 0.913176Z" fill="currentColor" />
    </svg>
  );
}
