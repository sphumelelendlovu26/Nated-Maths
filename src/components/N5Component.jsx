import ModuleComponent from "./ModuleComponent";
import { motion } from "framer-motion";

const N5Component = () => {
  const modules = [
    {
      id: 1,
      title: "Limits And Continuity",
      units: ["L'Hospitals Rule", "continuity"],
    },
    {
      id: 2,
      title: "Differention",
      units: ["Differentiation", "Differentiation Techniques"],
    },
    {
      id: 3,
      title: "Applications Of Differentiation",
      units: [
        "Newton Method For Approximating Roots",
        "Minima And Maxima",
        "Related Rates",
        "Rates Of Change",
      ],
    },
    {
      id: 4,
      title: "Integration",
      units: [
        "Basic Integration And Algebraic Subsitution",
        "Integration By Inspection",
        "Integration By algebraic substitution",
        "Integration By Trig Functions",
        "Integration By algebraic Functions",
        "Partial Fractions",
        "integration By Parts",
      ],
    },
  ];
  const MotionModuleComponent = motion(ModuleComponent);
  return (
    <ul>
      {modules.map((module, index) => {
        return (
          <MotionModuleComponent
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 * index }}
            module={module}
            key={module.id}
            className={`transition-all duration-700 ease-out   `}
          />
        );
      })}
    </ul>
  );
};
export default N5Component;
