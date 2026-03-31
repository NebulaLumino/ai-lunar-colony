"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

const APP_NAME = "Lunar Colonization Planner";
const TAGLINE = "AI-powered resource mapping, habitat siting & technology requirements";
const ACCENT = "hsl(15, 70%, 55%)";
const ACCENT_MID = "hsl(15, 60%, 45%)";

export default function LunarColonyPage() {
  const [missionGoal, setMissionGoal] = useState("");
  const [colonyType, setColonyType] = useState("");
  const [crewSize, setCrewSize] = useState("");
  const [timeline, setTimeline] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!missionGoal) { setOutput("Please describe the mission goal or colony concept."); return; }
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an expert lunar geologist, space systems engineer, and mission architect specializing in lunar exploration and settlement. Generate a comprehensive lunar colonization plan.

**Colony Parameters:**
- Mission Goal: ${missionGoal} (e.g., permanent research station, commercial mining operation, refueling depot, crewed landing base)
- Colony Type: ${colonyType || "Not specified"} (e.g., surface habitat, lava tube settlement, orbital station, pressurized rover fleet)
- Target Crew Size: ${crewSize || "Not specified"}
- Timeline: ${timeline || "Not specified"} (e.g., 2035 initial landing, 2040 permanent base, 2050 commercial operations)

Please provide:

## 🌙 Site Selection Analysis
Recommend optimal lunar landing/settlement sites based on the mission goal:
- Polar locations (Shackleton Crater, Cabeus) for water ice and sunlight
- Mid-latitude sites for moderate temperatures
- Lava tube sites for radiation protection
- Specific sites with resource potential (e.g., Marius Hills skylights, Aristarchus crater)
- Trade-offs between sites

## 💧 Resource Mapping
Identify and quantify critical resources:
- Water ice deposits (concentration, depth, extraction method)
- Regolith composition (oxygen extraction potential, metal content)
- Solar energy availability (permanent shadow vs. peak illumination zones)
- Helium-3 concentration for potential future fusion
- Thermal stability zones in lava tubes

## 🏗️ Habitat Architecture
Design the settlement architecture:
- Pressurized module configuration (inflatable vs. rigid)
- Radiation shielding方案 (regolith burial, active shielding)
- Life support system architecture (ECLSS)
- Power system design (nuclear vs. solar with battery storage)
- Communications infrastructure

## 🚀 Technology Requirements
List critical technologies needed:
- ISRU (In-Situ Resource Utilization) systems
- Excavation and construction robotics
- Power generation and distribution
- Thermal control systems
- Launch and landing systems for lunar surface access
- Medical and crew health systems

## 🗓️ Phased Development Plan
Provide a realistic phased timeline:
- Phase 1: Robotic precursor missions and resource mapping
- Phase 2: Initial crewed landing and basic habitat
- Phase 3: Expanded infrastructure and ISRU activation
- Phase 4: Permanent habitation and commercial activity
- Key milestones and decision gates

## 💰 Cost & Feasibility Notes
Provide high-level cost considerations and major international/commercial partnerships that could enable this mission.

## 📋 Plain-Language Summary`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response received.");
    } catch { setOutput("Error generating colonization plan. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #111 0%, #0a0a0a 50%, #111 100%)", color: "#e5e7eb", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header style={{ borderBottom: `1px solid ${ACCENT}33`, padding: "1.5rem 2rem", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
            <span style={{ color: ACCENT, fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>AI x Astronomy</span>
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginTop: "0.5rem", color: "#f9fafb", letterSpacing: "-0.02em" }}>{APP_NAME}</h1>
          <p style={{ color: "#9ca3af", fontSize: "0.9rem", marginTop: "0.25rem" }}>{TAGLINE}</p>
        </div>
      </header>
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem" }}>
        <div style={{ height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${ACCENT_MID}, ${ACCENT}, ${ACCENT_MID})`, marginBottom: "2rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#f3f4f6", marginBottom: "1.25rem" }}>Mission Concept</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={labelStyle}>Mission Goal / Colony Concept *</label>
                  <input type="text" value={missionGoal} onChange={(e) => setMissionGoal(e.target.value)} placeholder="e.g., Permanent research station at lunar south pole" style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Colony Type</label>
                  <select value={colonyType} onChange={(e) => setColonyType(e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
                    <option value="">Select colony type...</option>
                    <option value="surface">Surface Habitat</option>
                    <option value="lava-tube">Lava Tube Settlement</option>
                    <option value="orbital">Orbital Station (Gateway-style)</option>
                    <option value="rovers">Pressurized Rover Fleet</option>
                    <option value="underground">Underground / Bunker</option>
                  </select>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
                  <div>
                    <label style={labelStyle}>Target Crew Size</label>
                    <input type="text" value={crewSize} onChange={(e) => setCrewSize(e.target.value)} placeholder="e.g., 4, 12, 100" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>Development Timeline</label>
                    <input type="text" value={timeline} onChange={(e) => setTimeline(e.target.value)} placeholder="e.g., 2035-2045, 10-year plan" style={inputStyle} />
                  </div>
                </div>
                <button onClick={handleGenerate} disabled={loading} style={{ ...buttonStyle, background: loading ? "rgba(180,60,0,0.3)" : ACCENT, cursor: loading ? "not-allowed" : "pointer", boxShadow: loading ? "none" : `0 0 20px ${ACCENT}55` }}>
                  {loading ? "Planning..." : "Plan Lunar Colony"}
                </button>
              </div>
            </div>
            <div style={{ marginTop: "1rem", background: "rgba(180,60,0,0.05)", border: `1px solid ${ACCENT}22`, borderRadius: 12, padding: "1rem 1.25rem" }}>
              <p style={{ fontSize: "0.78rem", color: "#9ca3af", lineHeight: 1.6 }}>
                <span style={{ color: ACCENT, fontWeight: 600 }}>Water Ice:</span> NASA's LCROSS mission confirmed water ice in permanently shadowed craters at the lunar poles. Concentrations of up to 5-10% by weight have been detected in the regolith of these cold traps.
              </p>
            </div>
          </div>
          <div>
            {output ? (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.75rem", minHeight: 400 }}>
                <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#d1d5db", marginBottom: "1.25rem" }}>Colonization Plan</h2>
                <div style={{ color: "#d1d5db", fontSize: "0.875rem", lineHeight: 1.75, overflowY: "auto", maxHeight: "calc(100vh - 380px)" }}>
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "1.75rem", minHeight: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", border: `2px solid ${ACCENT}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }}>🌙</div>
                <p style={{ color: "#6b7280", fontSize: "0.875rem", textAlign: "center" }}>Enter mission goal and parameters<br /><strong style={{ color: "#9ca3af" }}>to generate colonization plan</strong></p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer style={{ borderTop: `1px solid ${ACCENT}22`, padding: "1.25rem 2rem", textAlign: "center", color: "#4b5563", fontSize: "0.75rem", marginTop: "2rem" }}>AI x Astronomy · Cycle 67 · Powered by DeepSeek · For educational and research purposes</footer>
    </div>
  );
}

const labelStyle: React.CSSProperties = { display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#9ca3af", marginBottom: "0.35rem", letterSpacing: "0.04em", textTransform: "uppercase" };
const inputStyle: React.CSSProperties = { width: "100%", padding: "0.6rem 0.85rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#f3f4f6", fontSize: "0.875rem", outline: "none", boxSizing: "border-box" };
const buttonStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 1rem", borderRadius: 10, border: "none", color: "#fff", fontSize: "0.875rem", fontWeight: 700, transition: "all 0.2s", marginTop: "0.5rem" };
