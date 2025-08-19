import React from 'react';

const LandingPage = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white p-8 animate-fade-in">
      <h1 className="text-4xl md:text-6xl font-extrabold text-teal-300 tracking-wider mb-4 animate-slide-in-top">
        ¡Bienvenido!
      </h1>
      <h2 className="text-xl md:text-3xl text-gray-400 mb-8 animate-slide-in-bottom">
        Proyecto de Predicción de Abandono de Clientes
      </h2>

      <div className="max-w-4xl mx-auto text-lg leading-relaxed text-center mb-12">
        <p className="mb-4">
          Hola, soy <span className="font-bold text-teal-300">Luis Villalobos</span>. Este es uno de mis proyectos, enfocado en el análisis y la predicción del abandono de clientes (Churn) adaptado a empresa x para la proteccion de datos.
        </p>
        <p className="mb-4">
          El objetivo principal es identificar patrones en el comportamiento de los clientes para predecir si es probable que se vayan, lo que permite a la empresa tomar medidas proactivas para retenerlos. Para lograrlo, se utilizó un enfoque de aprendizaje automático supervisado.
        </p>
        <p className="mb-4">
          <span className="font-bold text-yellow-400">Herramientas utilizadas:</span>
          <ul className="list-disc list-inside mt-2 text-gray-300">
            <li>
              <span className="font-semibold text-yellow-400">React:</span> Para la interfaz de usuario interactiva del dashboard.
            </li>
            <li>
              <span className="font-semibold text-yellow-400">D3.js:</span> Para la visualización de datos personalizada, incluyendo el gráfico de pastel y el de barras.
            </li>
            <li>
              <span className="font-semibold text-yellow-400">Python y Scikit-learn:</span> (Back-end) para la limpieza de datos, análisis exploratorio y construcción del modelo de Machine Learning.
            </li>
          </ul>
        </p>
        <p className="mb-4">
          <span className="font-bold text-yellow-400">Estrategia de Machine Learning:</span>
          <br />
          Se utilizó un modelo de **clasificación** para predecir la variable binaria 'Churn' (Sí/No). La estrategia incluyó:
          <ul className="list-disc list-inside mt-2 text-gray-300">
            <li>
              Limpieza y preprocesamiento de los datos en jupyter notebook.
            </li>
            <li>
              Análisis exploratorio para entender las correlaciones entre variables como el tipo de contrato, los cargos mensuales y la permanencia.
            </li>
            <li>
              Entrenamiento de un modelo (ej. Regresión Logística, Random Forest o Gradient Boosting) para clasificar a los clientes como "Churn" o "No Churn" con alta precisión.
            </li>
            <li>
              Evaluación del modelo con métricas como la precisión, el recall y el F1-score para asegurar su robustez.
            </li>
          </ul>
        </p>
      </div>

      <button
        onClick={onStart}
        className="px-8 py-3 bg-teal-500 text-white font-bold rounded-full shadow-lg hover:bg-teal-400 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50"
      >
        Ver el Dashboard
      </button>
    </div>
  );
};

export default LandingPage;