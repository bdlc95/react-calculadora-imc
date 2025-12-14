import React, { useState } from 'react';
import './App.css'; // Certifique-se de ter este arquivo ou estilos inline

// Tabela de Classificação do IMC
const classificacaoIMC = (imc) => {
  if (imc < 18.5) {
    return 'Magreza';
  } else if (imc >= 18.5 && imc <= 24.9) {
    return 'Normal';
  } else if (imc >= 25.0 && imc <= 29.9) {
    return 'Sobrepeso';
  } else if (imc >= 30.0 && imc <= 34.9) {
    return 'Obesidade Grau I';
  } else if (imc >= 35.0 && imc <= 39.9) {
    return 'Obesidade Grau II (Severa)';
  } else if (imc >= 40.0) {
    return 'Obesidade Grau III (Mórbida)';
  }
  return 'Aguardando dados...';
};

const TabelaIMC = () => (
    <table className="tabela-imc">
        <thead>
            <tr>
                <th>IMC</th>
                <th>Classificação</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>Menor que 18,5</td><td>Magreza</td></tr>
            <tr><td>18,5 a 24,9</td><td>Normal</td></tr>
            <tr><td>25,0 a 29,9</td><td>Sobrepeso</td></tr>
            <tr><td>30,0 a 34,9</td><td>Obesidade Grau I</td></tr>
            <tr><td>35,0 a 39,9</td><td>Obesidade Grau II (Severa)</td></tr>
            <tr><td>Maior ou igual a 40,0</td><td>Obesidade Grau III (Mórbida)</td></tr>
        </tbody>
    </table>
);

function App() {
  // 1. Estado para armazenar os valores do formulário
  const [altura, setAltura] = useState(''); // Altura em metros
  const [peso, setPeso] = useState('');     // Peso em kg
  
  // 2. Estado para armazenar o resultado do cálculo
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  // 3. Função para calcular o IMC
  const calcularIMC = (e) => {
    e.preventDefault(); // Impede o recarregamento padrão do formulário

    // Converte os valores para números
    const alt = parseFloat(altura);
    const pes = parseFloat(peso);

    // Validação básica: verifica se são números positivos
    if (alt > 0 && pes > 0) {
      // Cálculo: Peso / (Altura * Altura)
      const imcCalculado = pes / (alt * alt);
      
      // Atualiza o estado com o IMC formatado (2 casas decimais)
      setImc(imcCalculado.toFixed(2));
      
      // Atualiza o estado com a classificação
      setClassificacao(classificacaoIMC(imcCalculado));
    } else {
      // Reseta ou exibe um erro se os dados forem inválidos
      setImc(null);
      setClassificacao('Por favor, insira valores válidos.');
    }
  };

  // 4. Função para resetar o formulário e resultados
  const resetarFormulario = () => {
    setAltura('');
    setPeso('');
    setImc(null);
    setClassificacao('');
  };

  return (
    <div className="container">
      <h1>Calculadora de Índice de Massa Corporal (IMC)</h1>
      <form onSubmit={calcularIMC}>
        <div className="form-group">
          <label htmlFor="altura">Altura (m):</label>
          <input
            id="altura"
            type="number"
            step="0.01" // Permite decimais
            placeholder="Ex: 1.75"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="peso">Peso (kg):</label>
          <input
            id="peso"
            type="number"
            step="0.1" // Permite decimais
            placeholder="Ex: 70.5"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            required
          />
        </div>

        <div className="buttons-group">
            <button type="submit" className="button-calcular">
                Calcular IMC
            </button>
            <button type="button" onClick={resetarFormulario} className="button-resetar">
                Limpar
            </button>
        </div>
      </form>
      
      {/* 5. Exibição dos Resultados */}
      {imc && classificacao && (
        <div className="resultado">
          <h2>Seu IMC é: **{imc}**</h2>
          <h3>Classificação: **{classificacao}**</h3>
        </div>
      )}

      <hr />
      
      <h3>Tabela de Referência do IMC</h3>
      <TabelaIMC />
      
    </div>
  );
}

export default App;