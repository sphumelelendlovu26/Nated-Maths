const ModuleComponent = ({ module }) => {
  return (
    <div className={`moduleContainer  `}>
      <h1 className="text-2xl text-center mb-3">Module : {module.id}</h1>
      <ul>
        {module.units.map((unit) => {
          return (
            <li
              key={unit}
              className={`flex justify-center pl-1.5 transition-all duration-700 ease-out `}
            >
              {unit}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default ModuleComponent;
