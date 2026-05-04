const shimmer = `
  @keyframes shimmer {
    0% { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
`;

export default function Skeleton({ width = "100%", height = 16, radius = 8, style = {} }) {
  return (
    <>
      <style>{shimmer}</style>
      <div style={{
        width, height, borderRadius: radius,
        background: "linear-gradient(90deg, var(--card2) 25%, #252a38 50%, var(--card2) 75%)",
        backgroundSize: "800px 100%",
        animation: "shimmer 1.4s infinite linear",
        ...style
      }}/>
    </>
  );
}

export function MatchRowSkeleton() {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: 12, padding: "14px 18px", marginBottom: 8
    }}>
      <Skeleton width={28} height={28} radius="50%" style={{flexShrink:0}}/>
      <Skeleton width={100} height={14}/>
      <Skeleton width={36} height={24} style={{marginLeft:"auto"}}/>
      <Skeleton width={100} height={14}/>
      <Skeleton width={28} height={28} radius="50%" style={{flexShrink:0}}/>
      <Skeleton width={80} height={12} style={{marginLeft:"auto"}}/>
      <Skeleton width={80} height={12}/>
    </div>
  );
}

export function LiveCardSkeleton() {
  return (
    <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:14,padding:14}}>
      <Skeleton width={100} height={10} style={{marginBottom:12}}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
          <Skeleton width={36} height={36} radius="50%"/>
          <Skeleton width={60} height={10}/>
        </div>
        <Skeleton width={60} height={36}/>
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
          <Skeleton width={36} height={36} radius="50%"/>
          <Skeleton width={60} height={10}/>
        </div>
      </div>
      <div style={{display:"flex",gap:6,marginTop:12}}>
        <Skeleton height={32} radius={8}/>
        <Skeleton height={32} radius={8}/>
        <Skeleton height={32} radius={8}/>
      </div>
    </div>
  );
}

export function TableRowSkeleton({ rows = 5 }) {
  return Array.from({length: rows}).map((_,i) => (
    <div key={i} style={{
      display:"grid", gridTemplateColumns:"1fr 20px 20px 28px 28px 28px",
      gap:4, padding:"7px 14px", borderTop:"1px solid var(--border)", alignItems:"center"
    }}>
      <div style={{display:"flex",gap:6,alignItems:"center"}}>
        <Skeleton width={18} height={18} radius="50%"/>
        <Skeleton width={80} height={11}/>
      </div>
      {[20,20,28,28,28].map((w,j)=><Skeleton key={j} width={w} height={11}/>)}
    </div>
  ));
}