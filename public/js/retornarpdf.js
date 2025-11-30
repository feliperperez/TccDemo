document.getElementById("gerarPDF").addEventListener("click", function () {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Captura os dados do formulário
  const formData = new FormData(document.querySelector("form"));
  let yPosition = 20; // Posição inicial no eixo Y

  // Título do PDF
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Formulário de Avaliação Capilar", 10, yPosition);
  yPosition += 10;

  // Mapeamento de rótulos personalizados
  const fieldLabels = {
    nomeCompleto: "Nome completo",
    dataNascimento: "Data de Nascimento",
    celular: "Celular",
    email: "E-mail",
    profissao: "Profissão",
    endereco: "Endereço",
    origemHereditária: "Tem origem hereditária",
    tipoCabelo: "Tipo de cabelo",
    condicaoCabelo: "Condição aparente",
    tipoOleosidade: "Oleoso, seco, etc",
    tratamentoCapilar: "Tratamento Capilar",
    frequenciaLavar: "Frequência de Lavar",
    quedaCapilar: "Queda Capilar",
    condicoesMedicas: "Condições Médicas",
    cirurgiaRecente: "Cirurgia Recente",
    condicaoAutoImune: "Condição Auto Imune",
    alergiaCosmetico: "Alergia a Cosméticos",
    alergiaMedicamento: "Alergia a Medicamentos",
    usoMedicamento: "Uso de Medicamentos",
    problemasCardiacos: "Problemas cardíacos",
    rotinaCabelos: "Rotina com os Cabelos",
    estresse: "Costuma se estressar muito durante o dia?",
    dietaRestrita: "Dieta com restrições alimentares",
  };

  // Captura os campos de texto condicionais manualmente
  const conditionalFields = [
    {
      id: "tratamentoCapilarTexto",
      label: "Uso de produtos para tratamento capilar",
    },
    {
      id: "frequenciaLavarTexto",
      label: "Com que frequência lava os cabelos",
    },
    { id: "quedaCapilarTexto", label: "Está com queda capilar" },
    {
      id: "condicoesMedicasTexto",
      label: "Trombose? Prótese? Placas? Pinos? Marca-passo",
    },
    {
      id: "cirurgiaRecenteTexto",
      label: "Passou por alguma cirurgia recente",
    },
    {
      id: "condicaoAutoImuneTexto",
      label: "Possui alguma condição auto imune",
    },
    {
      id: "alergiaCosmeticoTexto",
      label: "Tem alergia a algum cosmético",
    },
    {
      id: "alergiaMedicamentoTexto",
      label: "Tem alergia a algum medicamento",
    },
    {
      id: "usoMedicamentoTexto",
      label: "Faz uso de algum medicamento? Qual frequência?",
    },
  ];

  // Adiciona os dados do formulário ao PDF
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  for (const [key, value] of formData.entries()) {
    // Usa o rótulo personalizado, se existir
    const label = fieldLabels[key] || key;

    // Verifica se o campo é um texto longo (como rotinaCabelos)
    if (key === "rotinaCabelos") {
      const wrappedText = doc.splitTextToSize(value, 180); // Divide o texto em linhas com largura máxima de 180
      doc.text(`${label}:`, 10, yPosition); // Adiciona o rótulo
      yPosition += 8;
      wrappedText.forEach((line) => {
        doc.text(line, 10, yPosition); // Adiciona cada linha do texto
        yPosition += 8;

        // Verifica se a posição Y ultrapassou o limite da página
        if (yPosition > 280) {
          doc.addPage();
          yPosition = 20;
        }
      });
    } else {
      doc.text(`${label}: ${value}`, 10, yPosition);
      yPosition += 8; // Incrementa a posição Y para a próxima linha
    }

    // Verifica se a posição Y ultrapassou o limite da página
    if (yPosition > 280) {
      doc.addPage(); // Adiciona uma nova página
      yPosition = 20; // Reseta a posição Y
    }
  }

  // Salva o PDF
  doc.save("formulario_respostas.pdf");
});

document.getElementById("imprimirPDF").addEventListener("click", function () {
  window.print(); // Abre a interface de impressão do navegador
});
