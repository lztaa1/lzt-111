import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import ConsumerBehavior from "@/pages/ConsumerBehavior";
import MarketAnalysis from "@/pages/MarketAnalysis";
import DataVisualization from "@/pages/DataVisualization";
import PythonAnalysis from "@/pages/PythonAnalysis";
import ECommerce from "@/pages/ECommerce";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/consumer-behavior" element={<ConsumerBehavior />} />
        <Route path="/market-analysis" element={<MarketAnalysis />} />
        <Route path="/data-visualization" element={<DataVisualization />} />
        <Route path="/python-analysis" element={<PythonAnalysis />} />
        <Route path="/e-commerce" element={<ECommerce />} />
      </Routes>
    </Router>
  );
}