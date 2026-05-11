
const container = document.querySelector("#paises");
const loading = document.querySelector("#loading");
const erro = document.querySelector("#erro");

async function carregarPaises() {
  try {
    loading.textContent = "Carregando...";
    erro.textContent = "";

    const resposta = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,currencies,population,flags");

    if (!resposta.ok) {
      throw new Error("Erro na API");
    }

    const dados = await resposta.json();

    loading.textContent = "";

    let html = "";

    const lista = dados.slice(0, 20);

    lista.forEach((pais) => {
      const nome = pais.name?.common || "Sem nome";

      const capital = pais.capital
        ? pais.capital[0]
        : "Não informado";

      const populacao = pais.population
        ? pais.population.toLocaleString()
        : "Não informado";

      const moeda = pais.currencies
        ? Object.values(pais.currencies)[0].name
        : "Não informado";

      const bandeira = pais.flags?.svg || "";

      html += `
        <div class="col-md-3">
          <div class="card p-3 text-center shadow-sm h-100">
            <img src="${bandeira}" style="height:100px; object-fit:contain;">

            <h5 class="mt-2">${nome}</h5>

            <p><strong>Capital:</strong> ${capital}</p>

            <p><strong>Moeda:</strong> ${moeda}</p>

            <p><strong>População:</strong> ${populacao}</p>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

  } catch (erroCatch) {
    loading.textContent = "";
    erro.textContent = "Erro ao carregar países.";

    console.error(erroCatch);
  }
}

carregarPaises();
