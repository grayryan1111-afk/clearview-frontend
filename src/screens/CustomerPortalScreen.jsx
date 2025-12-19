import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://127.0.0.1:5000";

export default function CustomerPortalScreen() {
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch(`${API}/quotes`).then(r=>r.json()).then(d=>setQuotes(d.reverse()));
  }, []);

  const invoice = (id) => window.open(`${API}/invoice/${id}`, "_blank");

  const pay = async (id, includeCaulking) => {
    const r = await fetch(`${API}/pay/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ includeCaulking })
    });
    const d = await r.json();
    window.location.href = d.url;
  };

  return (
    <div style={s.page}>
      <h1 style={s.title}>Customer Portal</h1>
      {quotes.map(q=>(
        <div key={q.id} style={s.card}>
          <strong>{q.address}</strong>
          <div>{q.type}</div>
          <div>Cleaning: ${q.cleaning.total}</div>
          {q.caulking && (
            <div>
              Caulking est: ${Math.round((q.caulking.estimatedRange[0]+q.caulking.estimatedRange[1])/2)}
            </div>
          )}
          <div style={s.actions}>
            <button style={s.btn} onClick={()=>invoice(q.id)}>Invoice</button>
            <button style={s.pay} onClick={()=>pay(q.id,false)}>Pay (Cleaning)</button>
            {q.caulking && (
              <button style={s.pay2} onClick={()=>pay(q.id,true)}>
                Pay (Incl. Caulking)
              </button>
            )}
          </div>
        </div>
      ))}
      <button style={s.back} onClick={()=>navigate("/")}>Back</button>
    </div>
  );
}

const s = {
  page:{minHeight:"100vh",padding:24,background:"linear-gradient(135deg,#fef3c7,#e0f2fe)"},
  title:{fontSize:30,fontWeight:900,marginBottom:20},
  card:{background:"#fff",borderRadius:16,padding:16,marginBottom:16},
  actions:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"},
  btn:{padding:10,borderRadius:10,border:"none",fontWeight:700},
  pay:{padding:10,borderRadius:10,border:"none",fontWeight:700,background:"linear-gradient(135deg,#22c55e,#38bdf8)"},
  pay2:{padding:10,borderRadius:10,border:"none",fontWeight:700,background:"linear-gradient(135deg,#a78bfa,#f472b6)"},
  back:{width:"100%",padding:16,borderRadius:16,border:"none",fontWeight:800}
};
