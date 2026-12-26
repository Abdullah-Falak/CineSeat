const PageHeader = ({ kicker, title, text }) => (
  <div className="max-w-7xl mx-auto px-4 pt-10 pb-2">
    {kicker && <p className="text-secondary text-xs font-black uppercase tracking-[0.25em]">{kicker}</p>}
    <h1 className="text-4xl md:text-5xl font-black mt-2 tracking-tight">{title}</h1>
    {text && <p className="text-gray-400 mt-3 max-w-2xl leading-relaxed">{text}</p>}
  </div>
);

export default PageHeader;
