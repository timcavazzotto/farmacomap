const FARMACOS = [
  {
    "farmaco": "Captopril",
    "tipo": "fármaco",
    "classe": "C09 — Agentes com ação no sistema renina-angiotensina",
    "subclasse": "C09AA — Inibidores da ECA simples (C09AA01)",
    "uso_clinico": "Hipertensão arterial sistêmica; insuficiência cardíaca; nefropatia diabética.",
    "mecanismo_acao": "Inibe a enzima conversora de angiotensina (ECA), bloqueando a conversão de angiotensina I em angiotensina II. Isso reduz a vasoconstrição e a secreção de aldosterona, diminuindo a resistência vascular periférica e a pressão arterial. Também reduz a degradação da bradicinina, contribuindo para efeito vasodilatador adicional (e para o efeito colateral clássico de tosse seca).",
    "apresentacoes": [
      "Comprimido 25 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Amoxicilina + Clavulanato de Potássio",
    "tipo": "fármaco (associação)",
    "classe": "J01 — Antibacterianos para uso sistêmico",
    "subclasse": "J01CR — Combinações de penicilinas, incluindo inibidores de beta-lactamase (J01CR02)",
    "uso_clinico": "Infecções bacterianas de vias respiratórias, otite média, sinusite, infecções de pele e tecidos moles, infecções do trato urinário.",
    "mecanismo_acao": "A amoxicilina inibe a síntese da parede celular bacteriana ao se ligar às proteínas ligadoras de penicilina (PBPs), bloqueando a transpeptidação do peptidoglicano. O clavulanato não tem ação antibacteriana relevante isolada, mas inibe irreversivelmente as beta-lactamases produzidas por bactérias resistentes, protegendo a amoxicilina da degradação enzimática e restaurando sua eficácia contra cepas produtoras dessa enzima.",
    "apresentacoes": [
      "Suspensão Oral 250 mg/5 mL",
      "Comprimido 500 mg + 125 mg"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Levonorgestrel + Etinilestradiol",
    "tipo": "fármaco (associação)",
    "classe": "G03 — Hormônios sexuais e moduladores do sistema genital",
    "subclasse": "G03AA — Progestagênios e estrogênios em combinação fixa (G03AA07)",
    "uso_clinico": "Contracepção oral; regulação do ciclo menstrual.",
    "mecanismo_acao": "O etinilestradiol e o levonorgestrel suprimem, por retroalimentação negativa, a secreção hipotalâmica de GnRH e, consequentemente, de LH e FSH pela hipófise, inibindo a ovulação. Também promovem espessamento do muco cervical (dificultando a penetração espermática) e alterações endometriais que reduzem a receptividade à implantação.",
    "apresentacoes": [
      "Comprimido 0,15 mg + 0,03 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Genito-Urinário e Hormônios Sexuais",
    "grupo_codigo": "G"
  },
  {
    "farmaco": "Haloperidol",
    "tipo": "fármaco",
    "classe": "N05 — Psicolépticos",
    "subclasse": "N05AD — Derivados da butirofenona (N05AD01)",
    "uso_clinico": "Esquizofrenia e outros transtornos psicóticos; agitação psicomotora; controle de tiques na síndrome de Tourette.",
    "mecanismo_acao": "Antagonista potente dos receptores dopaminérgicos D2, principalmente na via mesolímbica, reduzindo os sintomas positivos da psicose (alucinações, delírios). O bloqueio D2 concomitante na via nigroestriatal explica a alta incidência de efeitos extrapiramidais (parkinsonismo, distonia) característica dos antipsicóticos típicos de alta potência.",
    "apresentacoes": [
      "Comprimido 1 mg",
      "Comprimido 5 mg",
      "Solução Oral (Gotas) 2 mg/mL"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Metformina",
    "tipo": "fármaco",
    "classe": "A10 — Fármacos usados no diabetes",
    "subclasse": "A10BA — Biguanidas (A10BA02)",
    "uso_clinico": "Diabetes mellitus tipo 2 (primeira linha); síndrome dos ovários policísticos (uso off-label).",
    "mecanismo_acao": "Reduz a produção hepática de glicose (gliconeogênese) através da ativação da AMP-quinase (AMPK), além de aumentar a sensibilidade periférica à insulina no músculo esquelético e reduzir a absorção intestinal de glicose. Não estimula a secreção de insulina, por isso apresenta baixo risco de hipoglicemia quando usada isoladamente.",
    "apresentacoes": [
      "Comprimido 850 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Varfarina Sódica",
    "tipo": "fármaco",
    "classe": "B01 — Antitrombóticos",
    "subclasse": "B01AA — Antagonistas da vitamina K (B01AA03)",
    "uso_clinico": "Profilaxia e tratamento de trombose venosa profunda, embolia pulmonar, fibrilação atrial (prevenção de AVC cardioembólico), próteses valvares mecânicas.",
    "mecanismo_acao": "Inibe a enzima vitamina K epóxido redutase (VKORC1), impedindo a regeneração da vitamina K reduzida, necessária para a carboxilação (ativação) dos fatores de coagulação II, VII, IX e X, além das proteínas C e S. O efeito anticoagulante pleno é retardado (dias) até que os fatores já circulantes sejam depletados, exigindo monitorização por INR.",
    "apresentacoes": [
      "Comprimido 5 mg"
    ],
    "observacao": "Estreito índice terapêutico — monitorização de INR obrigatória",
    "grupo": "Sangue e Órgãos Formadores de Sangue",
    "grupo_codigo": "B"
  },
  {
    "farmaco": "Levotiroxina Sódica",
    "tipo": "fármaco",
    "classe": "H03 — Terapia tireoidiana",
    "subclasse": "H03AA — Hormônios tireoidianos (H03AA01)",
    "uso_clinico": "Reposição hormonal no hipotireoidismo primário e central; supressão do TSH em nódulos/carcinoma de tireoide.",
    "mecanismo_acao": "É a forma sintética da tiroxina (T4), convertida perifericamente em T3 (forma ativa) pelas deiodinases. O T3 se liga a receptores nucleares de hormônio tireoidiano, regulando a transcrição gênica e aumentando o metabolismo basal, a termogênese e a sensibilidade a catecolaminas em praticamente todos os tecidos.",
    "apresentacoes": [
      "Comprimido 25 mcg",
      "Comprimido 50 mcg",
      "Comprimido 100 mcg"
    ],
    "observacao": "Tomar em jejum, 30-60 min antes do café",
    "grupo": "Preparações Hormonais Sistêmicas (excl. sexuais)",
    "grupo_codigo": "H"
  },
  {
    "farmaco": "Sais para Reidratação Oral",
    "tipo": "fármaco",
    "classe": "A07 — Antidiarreicos, antimicrobianos e anti-inflamatórios intestinais",
    "subclasse": "A07CA — Agentes de reidratação oral (A07CA)",
    "uso_clinico": "Reposição de líquidos e eletrólitos em diarreia aguda e desidratação leve a moderada.",
    "mecanismo_acao": "A eficácia se baseia no cotransporte sódio-glicose (SGLT1) na borda em escova do enterócito, que permanece funcional mesmo durante episódios diarreicos, permitindo absorção acoplada de sódio e água junto com a glicose e restaurando o equilíbrio hidroeletrolítico segundo a fórmula reduzida em osmolaridade recomendada pela OMS.",
    "apresentacoes": [
      "Sachê 27,9 g"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Sertralina",
    "tipo": "fármaco",
    "classe": "N06 — Psicoanalépticos",
    "subclasse": "N06AB — Inibidores seletivos da recaptação de serotonina (N06AB06)",
    "uso_clinico": "Transtorno depressivo maior; transtornos de ansiedade (TAG, pânico, TOC, TEPT).",
    "mecanismo_acao": "Bloqueia seletivamente o transportador de recaptação de serotonina (SERT) na fenda sináptica, aumentando a disponibilidade de serotonina no espaço sináptico. O efeito clínico antidepressivo pleno é retardado (2-4 semanas), atribuído a adaptações neuroplásticas secundárias (dessensibilização de autorreceptores, alterações na expressão gênica) e não apenas ao aumento agudo de serotonina.",
    "apresentacoes": [
      "Comprimido 50 mg (Cloridrato)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Aciclovir",
    "tipo": "fármaco",
    "classe": "J05 — Antivirais para uso sistêmico",
    "subclasse": "J05AB — Nucleosídeos e nucleotídeos, exceto inibidores da transcriptase reversa (J05AB01)",
    "uso_clinico": "Infecções por herpes simples (labial, genital) e herpes-zóster; uso tópico em herpes labial recorrente.",
    "mecanismo_acao": "É um análogo de nucleosídeo (guanosina) que precisa ser fosforilado inicialmente pela timidina-quinase viral — enzima presente apenas em células infectadas, o que confere seletividade. As fosforilações subsequentes por quinases celulares geram aciclovir trifosfato, que inibe competitivamente a DNA-polimerase viral e, ao ser incorporado à cadeia de DNA, atua como terminador de cadeia por não possuir grupamento 3'-hidroxila.",
    "apresentacoes": [
      "Comprimido 200 mg",
      "Creme 50 mg/g"
    ],
    "observacao": null,
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Ácido Acetilsalicílico (AAS)",
    "tipo": "fármaco",
    "classe": "N02 — Analgésicos / B01 — Antitrombóticos (classificação dose-dependente)",
    "subclasse": "N02BA — Ácido salicílico e derivados (N02BA01); em baixas doses, B01AC06 — Inibidores da agregação plaquetária",
    "uso_clinico": "Em doses altas: analgesia, antipirese, anti-inflamação. Em baixas doses (75-100 mg): profilaxia secundária de eventos cardiovasculares e cerebrovasculares aterotrombóticos.",
    "mecanismo_acao": "Inibe irreversivelmente a ciclo-oxigenase (COX-1 e COX-2) por acetilação, bloqueando a síntese de prostaglandinas e tromboxano A2. Em plaquetas anucleadas, essa inibição é permanente durante toda a vida útil da plaqueta (~7-10 dias), o que explica o efeito antiagregante prolongado mesmo em doses baixas, diferente do efeito analgésico/anti-inflamatório que requer doses maiores e é reversível com a renovação enzimática em outros tecidos.",
    "apresentacoes": [
      "Comprimido 100 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Ácido Fólico",
    "tipo": "fármaco",
    "classe": "B03 — Antianêmicos",
    "subclasse": "B03BB — Ácido fólico e derivados (B03BB01)",
    "uso_clinico": "Prevenção e tratamento de anemia megaloblástica por deficiência de folato; profilaxia de defeitos do tubo neural na gestação.",
    "mecanismo_acao": "É convertido em tetraidrofolato, cofator essencial para reações de transferência de grupos monocarbono na síntese de purinas, timidilato e alguns aminoácidos. Sua deficiência compromete a síntese de DNA em células de alta taxa de replicação (como precursores hematopoiéticos), gerando eritropoiese megaloblástica.",
    "apresentacoes": [
      "Solução Oral 0,2 mg/mL (30 mL)",
      "Comprimido 5 mg"
    ],
    "observacao": null,
    "grupo": "Sangue e Órgãos Formadores de Sangue",
    "grupo_codigo": "B"
  },
  {
    "farmaco": "Albendazol",
    "tipo": "fármaco",
    "classe": "P02 — Antiparasitários",
    "subclasse": "P02CA — Derivados do benzimidazol (P02CA03)",
    "uso_clinico": "Tratamento de helmintíases intestinais (ascaridíase, ancilostomíase, tricuríase, enterobíase) e, em esquemas prolongados, cisticercose e hidatidose.",
    "mecanismo_acao": "Liga-se seletivamente à beta-tubulina dos helmintos, impedindo a polimerização em microtúbulos. Isso compromete o transporte intracelular de glicose e outras funções dependentes do citoesqueleto, levando à depleção energética, imobilização e morte do parasita.",
    "apresentacoes": [
      "Suspensão Oral 40 mg/mL (10 mL)",
      "Comprimido 400 mg"
    ],
    "observacao": null,
    "grupo": "Antiparasitários, Inseticidas e Repelentes",
    "grupo_codigo": "P"
  },
  {
    "farmaco": "Alendronato de Sódio",
    "tipo": "fármaco",
    "classe": "M05 — Fármacos para doenças ósseas",
    "subclasse": "M05BA — Bifosfonatos (M05BA04)",
    "uso_clinico": "Tratamento e prevenção da osteoporose pós-menopáusica e em homens; doença óssea de Paget.",
    "mecanismo_acao": "Bifosfonato nitrogenado que se incorpora à matriz óssea e é internalizado por osteoclastos durante a reabsorção. Inibe a enzima farnesil-pirofosfato sintase da via do mevalonato, impedindo a prenilação de pequenas GTPases essenciais para a função e sobrevivência do osteoclasto, resultando em apoptose osteoclástica e redução da reabsorção óssea.",
    "apresentacoes": [
      "Comprimido 70 mg"
    ],
    "observacao": "Administrar em jejum, com água, mantendo posição ereta por 30 min (risco de esofagite)",
    "grupo": "Sistema Musculoesquelético",
    "grupo_codigo": "M"
  },
  {
    "farmaco": "Alopurinol",
    "tipo": "fármaco",
    "classe": "M04 — Antigotosos",
    "subclasse": "M04AA — Preparações antigotosas com efeito na produção de ácido úrico (M04AA01)",
    "uso_clinico": "Tratamento de manutenção da hiperuricemia e prevenção de crises de gota; profilaxia de nefropatia úrica em síndrome de lise tumoral.",
    "mecanismo_acao": "Inibe a xantina-oxidase, enzima que converte hipoxantina em xantina e xantina em ácido úrico. A redução da produção de ácido úrico diminui sua concentração sérica e a formação de cristais de urato monossódico nas articulações. Não deve ser iniciado durante crise aguda de gota, pois pode prolongá-la.",
    "apresentacoes": [
      "Comprimido 300 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Musculoesquelético",
    "grupo_codigo": "M"
  },
  {
    "farmaco": "Ambroxol",
    "tipo": "fármaco",
    "classe": "R05 — Sistema Respiratório",
    "subclasse": "R05CB — Mucolíticos (R05CB06)",
    "uso_clinico": "Adjuvante no tratamento de afecções respiratórias com secreção brônquica espessa (bronquite aguda e crônica).",
    "mecanismo_acao": "Metabólito ativo da bromexina; estimula as células serosas do epitélio brônquico a produzir secreção mais fluida e estimula a produção de surfactante pulmonar, além de aumentar o batimento ciliar. O resultado é redução da viscosidade do muco e facilitação de sua eliminação pelo clearance mucociliar e pela tosse.",
    "apresentacoes": [
      "Xarope Adulto 30 mg/5 mL",
      "Xarope Infantil 15 mg/5 mL"
    ],
    "observacao": null,
    "grupo": "Sistema Respiratório",
    "grupo_codigo": "R"
  },
  {
    "farmaco": "Amiodarona",
    "tipo": "fármaco",
    "classe": "C01 — Cardíacos",
    "subclasse": "C01BD — Antiarrítmicos, classe III (C01BD01)",
    "uso_clinico": "Tratamento de arritmias ventriculares e supraventriculares refratárias, incluindo fibrilação atrial e taquicardia ventricular.",
    "mecanismo_acao": "Possui ações multicanal: bloqueia predominantemente os canais de potássio (prolongando a repolarização e o período refratário — efeito classe III), mas também bloqueia canais de sódio (classe I), tem propriedades antagonistas beta-adrenérgicas (classe II) e bloqueia canais de cálcio (classe IV) em menor grau. Esse perfil amplo explica sua eficácia em múltiplos tipos de arritmia e seu extenso perfil de efeitos adversos extracardíacos (tireoide, pulmão, fígado, córnea), decorrentes de sua estrutura iodada e alta lipofilicidade com acúmulo tecidual.",
    "apresentacoes": [
      "Comprimido 200 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Anlodipino",
    "tipo": "fármaco",
    "classe": "C08 — Bloqueadores de canais de cálcio",
    "subclasse": "C08CA — Derivados diidropiridínicos (C08CA01)",
    "uso_clinico": "Hipertensão arterial sistêmica; angina estável e vasoespástica (Prinzmetal).",
    "mecanismo_acao": "Bloqueia seletivamente os canais de cálcio tipo L nas células musculares lisas vasculares, reduzindo o influxo de cálcio e promovendo vasodilatação arterial periférica, com efeito mínimo sobre a contratilidade e condução cardíaca em comparação aos diidropiridínicos de ação central. Sua longa meia-vida permite administração uma vez ao dia.",
    "apresentacoes": [
      "Comprimido 5 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Atenolol",
    "tipo": "fármaco",
    "classe": "C07 — Beta-bloqueadores",
    "subclasse": "C07AB — Beta-bloqueadores seletivos (C07AB03)",
    "uso_clinico": "Hipertensão arterial, angina estável, controle de frequência em arritmias supraventriculares.",
    "mecanismo_acao": "Antagonista seletivo dos receptores beta-1 adrenérgicos, predominantes no coração. Reduz a frequência cardíaca, a contratilidade miocárdica e a liberação de renina, diminuindo o débito cardíaco e, secundariamente, a pressão arterial. A cardiosseletividade é relativa e diminui em doses altas.",
    "apresentacoes": [
      "Comprimido 50 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Beclometasona",
    "tipo": "fármaco",
    "classe": "R03 — Fármacos para doenças obstrutivas das vias aéreas",
    "subclasse": "R03BA — Glicocorticoides inalatórios (R03BA01)",
    "uso_clinico": "Tratamento de manutenção da asma e, em formulação nasal correlata, rinite alérgica.",
    "mecanismo_acao": "Glicocorticoide sintético que se difunde através da membrana celular e se liga a receptores glicocorticoides citoplasmáticos, translocando-se ao núcleo, onde modula a transcrição gênica: reduz a expressão de citocinas pró-inflamatórias (IL-4, IL-5, TNF-alfa) e aumenta a de proteínas anti-inflamatórias, reduzindo o infiltrado eosinofílico e a hiper-reatividade brônquica característicos da inflamação asmática.",
    "apresentacoes": [
      "Aerossol Inalatório Oral 50 mcg/dose",
      "Aerossol Inalatório Oral 250 mcg/dose"
    ],
    "observacao": null,
    "grupo": "Sistema Respiratório",
    "grupo_codigo": "R"
  },
  {
    "farmaco": "Bromoprida",
    "tipo": "fármaco",
    "classe": "A03 — Fármacos para doenças funcionais gastrointestinais",
    "subclasse": "A03FA — Propulsivos, por analogia à metoclopramida (fármaco de uso predominantemente nacional, sem código ATC individual atribuído pela OMS)",
    "uso_clinico": "Náuseas, vômitos e distúrbios da motilidade gastrointestinal (dispepsia, refluxo).",
    "mecanismo_acao": "Antagonista dos receptores dopaminérgicos D2 centrais (área postrema) e periféricos (trato gastrointestinal), com estrutura e mecanismo muito semelhantes à metoclopramida. O bloqueio D2 central reduz o estímulo emético, enquanto o bloqueio periférico aumenta o tônus do esfíncter esofágico inferior e acelera o esvaziamento gástrico (efeito pró-cinético).",
    "apresentacoes": [
      "Solução Oral 4 mg/mL (20 mL)"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Budesonida",
    "tipo": "fármaco",
    "classe": "R01 — Descongestionantes e outras preparações nasais para uso tópico",
    "subclasse": "R01AD — Corticosteroides de uso nasal (R01AD05)",
    "uso_clinico": "Rinite alérgica e rinossinusite; em formulações inalatórias orais (não incluída aqui), asma.",
    "mecanismo_acao": "Corticosteroide de alta potência tópica e baixa biodisponibilidade sistêmica, que se liga a receptores glicocorticoides na mucosa nasal, suprimindo a produção de mediadores inflamatórios (histamina, leucotrienos, citocinas) e reduzindo edema, hipersecreção e infiltrado eosinofílico da mucosa.",
    "apresentacoes": [
      "Suspensão Nasal 32 mcg"
    ],
    "observacao": null,
    "grupo": "Sistema Respiratório",
    "grupo_codigo": "R"
  },
  {
    "farmaco": "Butilbrometo de Escopolamina + Dipirona",
    "tipo": "fármaco (associação)",
    "classe": "A03 — Fármacos para doenças funcionais gastrointestinais (componente antiespasmódico) + N02 — Analgésicos (componente analgésico)",
    "subclasse": "A03BB — Combinações de antiespasmódicos anticolinérgicos com analgésicos; escopolamina é um anticolinérgico antimuscarínico (A03BB01), dipirona é uma pirazolona (N02BB02)",
    "uso_clinico": "Dor de origem espasmódica visceral (cólica biliar, renal, uterina, intestinal), frequentemente acompanhada de componente doloroso geral.",
    "mecanismo_acao": "A escopolamina bloqueia receptores muscarínicos M3 na musculatura lisa visceral, reduzindo o espasmo e a hipermotilidade. A dipirona (metamizol) inibe a síntese de prostaglandinas por ação central e periférica sobre a ciclo-oxigenase, com efeito analgésico e antipirético; seu mecanismo exato envolve também modulação de vias endocanabinoides e opioidérgicas centrais, ainda não totalmente elucidada.",
    "apresentacoes": [
      "Comprimido 10 mg + 250 mg",
      "Solução Oral 6,67 mg + 333,4 mg/mL"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Carbonato de Cálcio",
    "tipo": "fármaco",
    "classe": "A12 — Suplementos minerais",
    "subclasse": "A12AA — Preparações de cálcio (A12AA)",
    "uso_clinico": "Prevenção e tratamento de deficiência de cálcio; adjuvante no tratamento da osteoporose; antiácido em doses fracionadas.",
    "mecanismo_acao": "Fornece íons cálcio, essenciais para mineralização óssea, contração muscular, coagulação e sinalização celular. Em contato com o ácido gástrico, reage formando cloreto de cálcio e neutralizando a acidez, o que também explica seu uso adjuvante como antiácido.",
    "apresentacoes": [
      "Comprimido 500 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Carbonato de Cálcio + Vitamina D",
    "tipo": "fármaco (associação)",
    "classe": "A12 — Suplementos minerais",
    "subclasse": "A12AX — Cálcio em combinação com outros fármacos (colecalciferol)",
    "uso_clinico": "Prevenção e tratamento de osteoporose e deficiência combinada de cálcio e vitamina D.",
    "mecanismo_acao": "O cálcio fornece o substrato mineral para a matriz óssea. A vitamina D (colecalciferol) é hidroxilada no fígado e rim a calcitriol, que se liga a receptores nucleares (VDR) no intestino, aumentando a expressão de proteínas transportadoras de cálcio (calbindina) e, assim, sua absorção intestinal ativa — potencializando a disponibilidade do cálcio suplementado.",
    "apresentacoes": [
      "Comprimido 600 mg + 400 UI"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Carvedilol",
    "tipo": "fármaco",
    "classe": "C07 — Beta-bloqueadores",
    "subclasse": "C07AG — Alfa e beta-bloqueadores combinados (C07AG02)",
    "uso_clinico": "Insuficiência cardíaca com fração de ejeção reduzida; hipertensão arterial; angina.",
    "mecanismo_acao": "Bloqueia simultaneamente receptores beta-1, beta-2 e alfa-1 adrenérgicos, sem atividade simpaticomimética intrínseca. O bloqueio alfa-1 contribui para vasodilatação periférica adicional ao efeito beta-bloqueador clássico. Em insuficiência cardíaca, reduz a ativação simpática crônica deletéria, promovendo remodelamento reverso do ventrículo esquerdo ao longo do tempo.",
    "apresentacoes": [
      "Comprimido 3,125 mg",
      "Comprimido 6,25 mg",
      "Comprimido 12,5 mg",
      "Comprimido 25 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Cilostazol",
    "tipo": "fármaco",
    "classe": "B01 — Antitrombóticos / C04 — Vasodilatadores periféricos (classificação sobreposta)",
    "subclasse": "B01AC — Inibidores da agregação plaquetária, inibidor da fosfodiesterase III (B01AC23)",
    "uso_clinico": "Claudicação intermitente na doença arterial periférica.",
    "mecanismo_acao": "Inibe seletivamente a fosfodiesterase III (PDE3), aumentando os níveis intracelulares de AMPc em plaquetas e músculo liso vascular. Isso resulta em inibição da agregação plaquetária e vasodilatação arterial periférica, melhorando o fluxo sanguíneo e a distância de marcha em pacientes com claudicação.",
    "apresentacoes": [
      "Comprimido 50 mg"
    ],
    "observacao": null,
    "grupo": "Sangue e Órgãos Formadores de Sangue",
    "grupo_codigo": "B"
  },
  {
    "farmaco": "Cimetidina",
    "tipo": "fármaco",
    "classe": "A02 — Fármacos para distúrbios relacionados à acidez",
    "subclasse": "A02BA — Antagonistas dos receptores H2 (A02BA01)",
    "uso_clinico": "Doença ulcerosa péptica, doença do refluxo gastroesofágico leve, dispepsia.",
    "mecanismo_acao": "Bloqueia competitivamente os receptores H2 de histamina nas células parietais gástricas, reduzindo a secreção ácida basal e estimulada. É o protótipo da classe, mas apresenta maior potencial de interação medicamentosa que os demais antagonistas H2 por inibir o citocromo P450 hepático.",
    "apresentacoes": [
      "Comprimido 200 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Desogestrel",
    "tipo": "fármaco",
    "classe": "G03 — Hormônios sexuais e moduladores do sistema genital",
    "subclasse": "G03AC — Progestagênios (G03AC09)",
    "uso_clinico": "Contracepção hormonal em minipílula (progestagênio isolado), indicada inclusive durante amamentação.",
    "mecanismo_acao": "Progestagênio de 3ª geração que espessa o muco cervical e, em dose contínua, inibe a ovulação em parcela relevante dos ciclos ao suprimir o pico de LH. Também promove atrofia endometrial, reduzindo a receptividade à implantação.",
    "apresentacoes": [
      "Comprimido 75 mcg"
    ],
    "observacao": null,
    "grupo": "Sistema Genito-Urinário e Hormônios Sexuais",
    "grupo_codigo": "G"
  },
  {
    "farmaco": "Dexametasona",
    "tipo": "fármaco",
    "classe": "H02 — Corticosteroides para uso sistêmico",
    "subclasse": "H02AB — Glicocorticoides (H02AB02)",
    "uso_clinico": "Processos inflamatórios e alérgicos diversos, edema cerebral, antiemético adjuvante em quimioterapia, uso tópico em dermatoses inflamatórias.",
    "mecanismo_acao": "Glicocorticoide sintético de alta potência e longa duração, sem atividade mineralocorticoide relevante. Liga-se a receptores glicocorticoides citoplasmáticos, translocando-se ao núcleo e modulando a transcrição de genes inflamatórios (inibe NF-kB e AP-1), reduzindo a síntese de citocinas, prostaglandinas e leucotrienos.",
    "apresentacoes": [
      "Creme 1 mg/g (10 g)",
      "Comprimido 4 mg"
    ],
    "observacao": null,
    "grupo": "Preparações Hormonais Sistêmicas (excl. sexuais)",
    "grupo_codigo": "H"
  },
  {
    "farmaco": "Digoxina",
    "tipo": "fármaco",
    "classe": "C01 — Cardíacos",
    "subclasse": "C01AA — Glicosídeos digitálicos (C01AA05)",
    "uso_clinico": "Controle de frequência em fibrilação/flutter atrial; insuficiência cardíaca sintomática refratária (uso adjuvante).",
    "mecanismo_acao": "Inibe a bomba Na+/K+-ATPase da membrana dos miócitos, aumentando o sódio intracelular, o que reduz a atividade do trocador Na+/Ca2+ e eleva o cálcio intracelular disponível para contração (efeito inotrópico positivo). Também aumenta o tônus vagal, reduzindo a condução no nó atrioventricular — mecanismo central de seu efeito no controle de frequência em fibrilação atrial. Possui índice terapêutico estreito.",
    "apresentacoes": [
      "Comprimido 0,25 mg"
    ],
    "observacao": "Estreito índice terapêutico — monitorar sinais de intoxicação digitálica",
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Dipirona (Metamizol)",
    "tipo": "fármaco",
    "classe": "N02 — Analgésicos",
    "subclasse": "N02BB — Pirazolonas (N02BB02)",
    "uso_clinico": "Dor de intensidade leve a moderada e febre.",
    "mecanismo_acao": "Inibe a ciclo-oxigenase (COX-1/COX-2) de forma predominantemente central e periférica, reduzindo a síntese de prostaglandinas envolvidas na sensibilização de nociceptores e na termorregulação hipotalâmica. Evidências recentes sugerem também modulação do sistema endocanabinoide e de canais envolvidos na nocicepção, cujo papel exato ainda é discutido na literatura.",
    "apresentacoes": [
      "Comprimido 500 mg",
      "Solução Oral 500 mg/mL (10 mL)"
    ],
    "observacao": null,
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Doxazosina",
    "tipo": "fármaco",
    "classe": "C02 — Anti-hipertensivos",
    "subclasse": "C02CA — Antagonistas alfa-adrenérgicos periféricos (C02CA04)",
    "uso_clinico": "Hipertensão arterial; sintomas do trato urinário inferior associados à hiperplasia prostática benigna.",
    "mecanismo_acao": "Bloqueia seletivamente os receptores alfa-1 adrenérgicos pós-sinápticos na musculatura lisa vascular e prostática, promovendo vasodilatação (reduzindo a pressão arterial) e relaxamento do colo vesical e da cápsula prostática (melhorando o fluxo urinário).",
    "apresentacoes": [
      "Comprimido 2 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Enalapril",
    "tipo": "fármaco",
    "classe": "C09 — Agentes com ação no sistema renina-angiotensina",
    "subclasse": "C09AA — Inibidores da ECA simples (C09AA02)",
    "uso_clinico": "Hipertensão arterial; insuficiência cardíaca; nefropatia diabética e proteinúrica.",
    "mecanismo_acao": "Pró-fármaco hidrolisado no fígado a enalaprilato, que inibe a ECA, bloqueando a conversão de angiotensina I em angiotensina II e reduzindo a degradação da bradicinina. O resultado é vasodilatação, redução da secreção de aldosterona e diminuição da pós-carga cardíaca.",
    "apresentacoes": [
      "Comprimido 10 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Enantato de Noretisterona + Valerato de Estradiol",
    "tipo": "fármaco (associação)",
    "classe": "G03 — Hormônios sexuais e moduladores do sistema genital",
    "subclasse": "G03AA — Progestagênios e estrogênios em combinação fixa, formulação injetável mensal (contraceptivo hormonal combinado)",
    "uso_clinico": "Contracepção hormonal injetável de aplicação mensal.",
    "mecanismo_acao": "A combinação de um progestagênio (noretisterona, esterificado como enantato para liberação prolongada) e um estrogênio (estradiol, esterificado como valerato) suprime o eixo hipotálamo-hipófise-ovariano, inibindo a ovulação, além de espessar o muco cervical e alterar o endométrio, de forma análoga aos contraceptivos orais combinados, porém com liberação sustentada por via intramuscular.",
    "apresentacoes": [
      "Solução Injetável 50 mg + 5 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Genito-Urinário e Hormônios Sexuais",
    "grupo_codigo": "G"
  },
  {
    "farmaco": "Espironolactona",
    "tipo": "fármaco",
    "classe": "C03 — Diuréticos",
    "subclasse": "C03DA — Antagonistas da aldosterona (C03DA01)",
    "uso_clinico": "Insuficiência cardíaca com fração de ejeção reduzida, hiperaldosteronismo, ascite por cirrose, hipertensão resistente.",
    "mecanismo_acao": "Antagonista competitivo dos receptores mineralocorticoides no túbulo coletor renal, bloqueando a ação da aldosterona e reduzindo a reabsorção de sódio e água e a secreção de potássio (diurético poupador de potássio). Em insuficiência cardíaca, seu benefício vai além do efeito diurético, envolvendo redução da fibrose miocárdica mediada por aldosterona.",
    "apresentacoes": [
      "Comprimido 25 mg",
      "Comprimido 100 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Estriol",
    "tipo": "fármaco",
    "classe": "G03 — Hormônios sexuais e moduladores do sistema genital",
    "subclasse": "G03CA — Estrogênios naturais, uso tópico vaginal (G03CA04)",
    "uso_clinico": "Atrofia vaginal e sintomas urogenitais da menopausa (terapia hormonal tópica local).",
    "mecanismo_acao": "Estrogênio natural de baixa potência e curta duração de ação que, aplicado topicamente, se liga a receptores estrogênicos da mucosa vaginal, promovendo proliferação epitelial, aumento da vascularização e restauração do trofismo e da lubrificação local, com absorção sistêmica mínima comparado aos estrogênios orais.",
    "apresentacoes": [
      "Creme Vaginal 1 mg/g"
    ],
    "observacao": null,
    "grupo": "Sistema Genito-Urinário e Hormônios Sexuais",
    "grupo_codigo": "G"
  },
  {
    "farmaco": "Extrato Seco de Glycine max (isoflavona de soja)",
    "tipo": "fitoterápico",
    "classe": "Fitoterápico com atividade fitoestrogênica (sem classificação ATC oficial atribuída)",
    "subclasse": "Isoflavonas de soja (genisteína, daidzeína)",
    "uso_clinico": "Alívio de sintomas vasomotores leves a moderados da menopausa (fogachos), como alternativa não hormonal.",
    "mecanismo_acao": "As isoflavonas são fitoestrógenos que se ligam preferencialmente a receptores estrogênicos beta (ERβ), presentes em maior densidade fora do tecido mamário e endometrial, exercendo efeito estrogênico fraco e parcial. A magnitude do benefício clínico é modesta e variável entre estudos.",
    "apresentacoes": [
      "Comprimido 150 mg"
    ],
    "observacao": null,
    "grupo": "Fitoterápicos e Outros (sem ATC)",
    "grupo_codigo": "X"
  },
  {
    "farmaco": "Finasterida",
    "tipo": "fármaco",
    "classe": "G04 — Fármacos do trato genito-urinário",
    "subclasse": "G04CB — Inibidores da 5-alfa-redutase (G04CB01)",
    "uso_clinico": "Hiperplasia prostática benigna sintomática; alopecia androgenética (dose menor, uso não incluído nesta apresentação de 5 mg).",
    "mecanismo_acao": "Inibe seletivamente a 5-alfa-redutase tipo II, enzima que converte testosterona em di-hidrotestosterona (DHT), o principal andrógeno responsável pelo crescimento prostático. A redução dos níveis de DHT diminui o volume prostático ao longo de meses, melhorando os sintomas obstrutivos urinários.",
    "apresentacoes": [
      "Comprimido 5 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Genito-Urinário e Hormônios Sexuais",
    "grupo_codigo": "G"
  },
  {
    "farmaco": "Fluconazol",
    "tipo": "fármaco",
    "classe": "J02 — Antimicóticos para uso sistêmico",
    "subclasse": "J02AC — Derivados triazólicos (J02AC01)",
    "uso_clinico": "Candidíase vulvovaginal, orofaríngea e sistêmica; profilaxia de infecções fúngicas em imunossuprimidos.",
    "mecanismo_acao": "Inibe a enzima fúngica 14-alfa-desmetilase (dependente do citocromo P450), bloqueando a conversão de lanosterol em ergosterol — componente essencial da membrana celular fúngica. A depleção de ergosterol altera a permeabilidade e a função da membrana, inibindo o crescimento fúngico.",
    "apresentacoes": [
      "Cápsula 150 mg"
    ],
    "observacao": null,
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Furosemida",
    "tipo": "fármaco",
    "classe": "C03 — Diuréticos",
    "subclasse": "C03CA — Diuréticos de alça, sulfonamidas (C03CA01)",
    "uso_clinico": "Edema associado a insuficiência cardíaca, hepática ou renal; hipertensão arterial (uso adjuvante); emergências hipertensivas com sobrecarga volêmica.",
    "mecanismo_acao": "Inibe o cotransportador Na+/K+/2Cl- (NKCC2) na alça ascendente espessa de Henle, bloqueando a reabsorção desses íons e gerando efeito diurético potente e de início rápido. Por atuar em um segmento responsável por grande parte da reabsorção de sódio filtrado, tem maior eficácia natriurética que os tiazídicos.",
    "apresentacoes": [
      "Comprimido 40 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Glibenclamida",
    "tipo": "fármaco",
    "classe": "A10 — Fármacos usados no diabetes",
    "subclasse": "A10BB — Sulfonilureias (A10BB01)",
    "uso_clinico": "Diabetes mellitus tipo 2, como adjuvante ou alternativa quando metformina é insuficiente ou contraindicada.",
    "mecanismo_acao": "Liga-se ao receptor SUR1 dos canais de potássio sensíveis ao ATP (KATP) nas células beta pancreáticas, promovendo seu fechamento. Isso despolariza a membrana, abre canais de cálcio voltagem-dependentes e estimula a exocitose de insulina de forma independente da glicemia, o que explica o risco relevante de hipoglicemia.",
    "apresentacoes": [
      "Comprimido 5 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Gliclazida",
    "tipo": "fármaco",
    "classe": "A10 — Fármacos usados no diabetes",
    "subclasse": "A10BB — Sulfonilureias (A10BB09)",
    "uso_clinico": "Diabetes mellitus tipo 2.",
    "mecanismo_acao": "Mesmo mecanismo de classe das sulfonilureias: fecha canais KATP nas células beta pancreáticas, despolarizando a membrana e estimulando a secreção de insulina independente da glicose. Apresenta perfil de segurança cardiovascular e risco de hipoglicemia considerados mais favoráveis que a glibenclamida dentro da classe.",
    "apresentacoes": [
      "Comprimido 30 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Hidroclorotiazida",
    "tipo": "fármaco",
    "classe": "C03 — Diuréticos",
    "subclasse": "C03AA — Diuréticos tiazídicos simples (C03AA03)",
    "uso_clinico": "Hipertensão arterial sistêmica (primeira linha); edema leve a moderado.",
    "mecanismo_acao": "Inibe o cotransportador Na+/Cl- (NCC) no túbulo contorcido distal, reduzindo a reabsorção de sódio e água. O efeito anti-hipertensivo em longo prazo é atribuído tanto ao efeito diurético inicial quanto a um efeito vasodilatador direto que se sobrepõe com o tempo de uso.",
    "apresentacoes": [
      "Comprimido 25 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Hidróxido de Alumínio",
    "tipo": "fármaco",
    "classe": "A02 — Fármacos para distúrbios relacionados à acidez",
    "subclasse": "A02AB — Antiácidos, compostos de alumínio (A02AB01)",
    "uso_clinico": "Alívio sintomático de azia, dispepsia e hiperacidez gástrica.",
    "mecanismo_acao": "Reage quimicamente com o ácido clorídrico gástrico, neutralizando-o e formando cloreto de alumínio e água, o que eleva transitoriamente o pH gástrico e alivia sintomas dispépticos. Não altera a produção ácida, apenas neutraliza o ácido já secretado.",
    "apresentacoes": [
      "Suspensão Oral 60 mg/mL (150 mL)"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Ibuprofeno",
    "tipo": "fármaco",
    "classe": "M01 — Anti-inflamatórios e antirreumáticos",
    "subclasse": "M01AE — Derivados do ácido propiônico (M01AE01)",
    "uso_clinico": "Dor leve a moderada, febre, processos inflamatórios musculoesqueléticos.",
    "mecanismo_acao": "Inibe de forma não seletiva e reversível a ciclo-oxigenase (COX-1 e COX-2), reduzindo a síntese de prostaglandinas envolvidas na inflamação, dor e febre. A inibição concomitante da COX-1 gástrica e renal explica seu perfil de efeitos adversos gastrointestinais e renais, comum aos AINEs não seletivos.",
    "apresentacoes": [
      "Suspensão Oral 50 mg/mL (30 mL)",
      "Comprimido 600 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Musculoesquelético",
    "grupo_codigo": "M"
  },
  {
    "farmaco": "Isossorbida Mononitrato",
    "tipo": "fármaco",
    "classe": "C01 — Cardíacos",
    "subclasse": "C01DA — Nitratos orgânicos (C01DA14)",
    "uso_clinico": "Profilaxia de crises anginosas em doença arterial coronariana crônica.",
    "mecanismo_acao": "É metabolizado a óxido nítrico (NO), que ativa a guanilato-ciclase solúvel nas células musculares lisas vasculares, aumentando o GMPc e promovendo relaxamento da musculatura lisa. Predomina a venodilatação, reduzindo o retorno venoso e a pré-carga, o que diminui o consumo miocárdico de oxigênio; em doses maiores também ocorre dilatação arterial coronariana.",
    "apresentacoes": [
      "Comprimido 20 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Itraconazol",
    "tipo": "fármaco",
    "classe": "J02 — Antimicóticos para uso sistêmico",
    "subclasse": "J02AC — Derivados triazólicos (J02AC02)",
    "uso_clinico": "Micoses superficiais e sistêmicas, onicomicose, histoplasmose, blastomicose.",
    "mecanismo_acao": "Inibe a 14-alfa-desmetilase fúngica dependente do citocromo P450, bloqueando a síntese de ergosterol da membrana celular fúngica, de forma análoga ao fluconazol, porém com espectro mais amplo (incluindo Aspergillus) e maior potencial de interações medicamentosas por inibição do CYP3A4.",
    "apresentacoes": [
      "Cápsula 100 mg"
    ],
    "observacao": null,
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Ivermectina",
    "tipo": "fármaco",
    "classe": "P02 — Antiparasitários",
    "subclasse": "P02CF — Avermectinas (P02CF01)",
    "uso_clinico": "Estrongiloidíase, escabiose, oncocercose e outras parasitoses.",
    "mecanismo_acao": "Liga-se seletivamente a canais de cloreto glutamato-dependentes presentes em neurônios e células musculares de invertebrados (nematódeos e artrópodes), aumentando a permeabilidade ao cloreto e causando hiperpolarização, paralisia e morte do parasita. A seletividade decorre da ausência desses canais em vertebrados e da baixa permeabilidade da barreira hematoencefálica de mamíferos à ivermectina.",
    "apresentacoes": [
      "Comprimido 6 mg"
    ],
    "observacao": null,
    "grupo": "Antiparasitários, Inseticidas e Repelentes",
    "grupo_codigo": "P"
  },
  {
    "farmaco": "Lactulose",
    "tipo": "fármaco",
    "classe": "A06 — Laxantes",
    "subclasse": "A06AD — Laxantes osmóticos (A06AD11)",
    "uso_clinico": "Constipação intestinal crônica; encefalopatia hepática (redução de amônia).",
    "mecanismo_acao": "Dissacarídeo sintético não absorvível que atinge o cólon intacto, onde é fermentado por bactérias, gerando ácidos orgânicos que aumentam a osmolaridade luminal e atraem água para o lúmen, amolecendo as fezes e estimulando o peristaltismo. Na encefalopatia hepática, a acidificação do cólon converte amônia (NH3) em amônio (NH4+), forma menos absorvível, reduzindo a amônia sistêmica.",
    "apresentacoes": [
      "Xarope 667 mg/mL (120 mL)"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Levonorgestrel (isolado)",
    "tipo": "fármaco",
    "classe": "G03 — Hormônios sexuais e moduladores do sistema genital",
    "subclasse": "G03AC — Progestagênios, uso como contracepção de emergência (G03AC03)",
    "uso_clinico": "Contracepção de emergência após relação sexual desprotegida ou falha de método contraceptivo.",
    "mecanismo_acao": "Em dose única elevada, atua principalmente inibindo ou retardando a ovulação ao suprimir o pico de LH, quando administrado antes do pico ovulatório. Não tem efeito comprovado sobre a implantação já estabelecida, e sua eficácia diminui progressivamente quanto mais próxima da ovulação for a administração.",
    "apresentacoes": [
      "Comprimido 0,75 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Genito-Urinário e Hormônios Sexuais",
    "grupo_codigo": "G"
  },
  {
    "farmaco": "Loratadina",
    "tipo": "fármaco",
    "classe": "R06 — Anti-histamínicos para uso sistêmico",
    "subclasse": "R06AX — Outros anti-histamínicos, antagonista H1 de 2ª geração (R06AX13)",
    "uso_clinico": "Rinite alérgica, urticária e outras condições alérgicas com componente histamínico.",
    "mecanismo_acao": "Antagonista seletivo dos receptores H1 periféricos, com baixa penetração na barreira hematoencefálica, o que confere perfil de baixa sedação em comparação aos anti-histamínicos de 1ª geração. Bloqueia os efeitos da histamina liberada por mastócitos (vasodilatação, aumento de permeabilidade vascular, prurido).",
    "apresentacoes": [
      "Comprimido 10 mg",
      "Xarope 1 mg/mL"
    ],
    "observacao": null,
    "grupo": "Sistema Respiratório",
    "grupo_codigo": "R"
  },
  {
    "farmaco": "Losartana Potássica",
    "tipo": "fármaco",
    "classe": "C09 — Agentes com ação no sistema renina-angiotensina",
    "subclasse": "C09CA — Antagonistas simples da angiotensina II (C09CA01)",
    "uso_clinico": "Hipertensão arterial; nefropatia diabética; insuficiência cardíaca (alternativa a IECA).",
    "mecanismo_acao": "Bloqueia seletivamente o receptor AT1 da angiotensina II, impedindo seus efeitos vasoconstritores e de estímulo à secreção de aldosterona, sem interferir na degradação da bradicinina — o que explica a menor incidência de tosse seca em comparação aos IECAs.",
    "apresentacoes": [
      "Comprimido 50 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Metildopa",
    "tipo": "fármaco",
    "classe": "C02 — Anti-hipertensivos",
    "subclasse": "C02AB — Anti-hipertensivos de ação central, metildopa (C02AB01)",
    "uso_clinico": "Hipertensão arterial na gestação (fármaco de primeira escolha por segurança fetal estabelecida).",
    "mecanismo_acao": "É convertida centralmente em alfa-metilnoradrenalina, um agonista dos receptores alfa-2 adrenérgicos pré-sinápticos no bulbo, que reduz o efluxo simpático central, diminuindo a resistência vascular periférica e a pressão arterial.",
    "apresentacoes": [
      "Comprimido 250 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Metoclopramida",
    "tipo": "fármaco",
    "classe": "A03 — Fármacos para doenças funcionais gastrointestinais",
    "subclasse": "A03FA — Propulsivos (A03FA01)",
    "uso_clinico": "Náuseas e vômitos, gastroparesia, refluxo gastroesofágico (uso de curto prazo pelo risco de efeitos extrapiramidais).",
    "mecanismo_acao": "Antagonista dos receptores dopaminérgicos D2 (central, na área postrema, e periférico) e agonista dos receptores 5-HT4, o que aumenta o tônus do esfíncter esofágico inferior, acelera o esvaziamento gástrico e coordena a motilidade antroduodenal, além de suprimir o estímulo emético central.",
    "apresentacoes": [
      "Comprimido 10 mg",
      "Solução Oral 4 mg/mL"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Metoprolol",
    "tipo": "fármaco",
    "classe": "C07 — Beta-bloqueadores",
    "subclasse": "C07AB — Beta-bloqueadores seletivos (C07AB02)",
    "uso_clinico": "Hipertensão arterial, angina, insuficiência cardíaca (formulação de liberação prolongada), controle de frequência em arritmias.",
    "mecanismo_acao": "Antagonista seletivo dos receptores beta-1 adrenérgicos, reduzindo frequência cardíaca, contratilidade e liberação de renina. Em insuficiência cardíaca, o uso crônico em dose titulada reduz a ativação simpática deletéria e melhora a sobrevida a longo prazo.",
    "apresentacoes": [
      "Comprimido 50 mg",
      "Comprimido 100 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Miconazol",
    "tipo": "fármaco",
    "classe": "D01 — Antifúngicos de uso dermatológico / G01 — Antifúngicos de uso ginecológico",
    "subclasse": "Derivado imidazólico tópico (D01AC02 / G01AF04)",
    "uso_clinico": "Candidíase vulvovaginal e dermatofitoses/candidíase cutânea de uso tópico.",
    "mecanismo_acao": "Inibe a 14-alfa-desmetilase fúngica, bloqueando a síntese de ergosterol da membrana celular fúngica, de forma semelhante aos triazólicos sistêmicos, porém restrito à ação tópica local com absorção sistêmica desprezível.",
    "apresentacoes": [
      "Creme Dermatológico / Vaginal 20 mg/g"
    ],
    "observacao": null,
    "grupo": "Dermatológicos",
    "grupo_codigo": "D"
  },
  {
    "farmaco": "Neomicina + Bacitracina",
    "tipo": "fármaco (associação)",
    "classe": "D06 — Antibióticos e quimioterápicos de uso dermatológico",
    "subclasse": "D06AX — Combinações de antibióticos tópicos (aminoglicosídeo + polipeptídeo)",
    "uso_clinico": "Prevenção e tratamento de infecções bacterianas superficiais de pele (feridas, escoriações, queimaduras leves).",
    "mecanismo_acao": "A neomicina (aminoglicosídeo) liga-se à subunidade ribossômica 30S bacteriana, causando leitura incorreta do código genético e inibindo a síntese proteica. A bacitracina inibe a desfosforilação do carreador lipídico bactoprenol, bloqueando o transporte de precursores do peptidoglicano através da membrana e impedindo a síntese da parede celular. A combinação amplia o espectro de cobertura tópica contra Gram-positivos e Gram-negativos.",
    "apresentacoes": [
      "Pomada 5 mg/g + 250 UI/g"
    ],
    "observacao": null,
    "grupo": "Dermatológicos",
    "grupo_codigo": "D"
  },
  {
    "farmaco": "Nimesulida",
    "tipo": "fármaco",
    "classe": "M01 — Anti-inflamatórios e antirreumáticos",
    "subclasse": "M01AX — Outros anti-inflamatórios não esteroidais, inibidor preferencial de COX-2 (M01AX17)",
    "uso_clinico": "Dor e inflamação aguda de intensidade leve a moderada (uso de curta duração pelo risco de hepatotoxicidade).",
    "mecanismo_acao": "Inibe preferencialmente a ciclo-oxigenase 2 (COX-2), a isoforma induzida em processos inflamatórios, com menor afinidade pela COX-1 constitutiva gástrica em comparação aos AINEs clássicos, o que teoricamente reduz (mas não elimina) o risco gastrointestinal, às custas de um sinal de hepatotoxicidade que levou a restrições de uso em diversos países.",
    "apresentacoes": [
      "Comprimido 100 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Musculoesquelético",
    "grupo_codigo": "M"
  },
  {
    "farmaco": "Nistatina",
    "tipo": "fármaco",
    "classe": "A07 — Antidiarreicos, antimicrobianos e anti-inflamatórios intestinais",
    "subclasse": "A07AA — Antibióticos antifúngicos poliênicos (A07AA02)",
    "uso_clinico": "Candidíase oral e intestinal.",
    "mecanismo_acao": "Antibiótico poliênico que se liga ao ergosterol da membrana celular fúngica, formando poros que aumentam a permeabilidade da membrana e causam extravasamento de íons e conteúdo celular, levando à morte fúngica. Não é absorvido pelo trato gastrointestinal, atuando apenas topicamente na mucosa.",
    "apresentacoes": [
      "Suspensão Oral 100.000 UI/mL (50 mL)"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Omeprazol",
    "tipo": "fármaco",
    "classe": "A02 — Fármacos para distúrbios relacionados à acidez",
    "subclasse": "A02BC — Inibidores da bomba de prótons (A02BC01)",
    "uso_clinico": "Doença do refluxo gastroesofágico, doença ulcerosa péptica, erradicação de H. pylori (esquema combinado), profilaxia de lesão gástrica por AINEs.",
    "mecanismo_acao": "Pró-fármaco que, em meio ácido no canalículo secretor da célula parietal, se converte em sua forma ativa sulfenamida, ligando-se covalente e irreversivelmente à bomba H+/K+-ATPase, bloqueando a etapa final da secreção ácida gástrica. O efeito é duradouro, exigindo síntese de novas bombas para restaurar a secreção.",
    "apresentacoes": [
      "Cápsula 20 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Ondansetrona",
    "tipo": "fármaco",
    "classe": "A04 — Antieméticos e antinauseantes",
    "subclasse": "A04AA — Antagonistas da serotonina (5-HT3) (A04AA01)",
    "uso_clinico": "Prevenção e tratamento de náuseas e vômitos induzidos por quimioterapia, radioterapia ou pós-operatório.",
    "mecanismo_acao": "Antagonista seletivo dos receptores 5-HT3, presentes tanto no sistema nervoso central (área postrema, zona de gatilho quimiorreceptora) quanto perifericamente em terminações vagais do trato gastrointestinal. Ao bloquear esses receptores, impede a ativação do reflexo do vômito desencadeada pela liberação de serotonina por células enterocromafins lesadas (por exemplo, por quimioterápicos).",
    "apresentacoes": [
      "Comprimido Orodispersível 4 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Óxido de Zinco + Retinol + Colecalciferol",
    "tipo": "fármaco (associação)",
    "classe": "D02 — Emolientes e protetores",
    "subclasse": "D02AX — Preparações dermatológicas protetoras/cicatrizantes tópicas combinadas",
    "uso_clinico": "Prevenção e tratamento de dermatite de fralda e outras irritações cutâneas superficiais.",
    "mecanismo_acao": "O óxido de zinco forma uma barreira física oclusiva sobre a pele, protegendo contra umidade e atrito e exercendo leve efeito adstringente e anti-inflamatório local. O retinol (vitamina A) e o colecalciferol (vitamina D3) são incluídos por seu papel na proliferação e diferenciação dos queratinócitos, favorecendo a reepitelização.",
    "apresentacoes": [
      "Pomada"
    ],
    "observacao": null,
    "grupo": "Dermatológicos",
    "grupo_codigo": "D"
  },
  {
    "farmaco": "Paracetamol",
    "tipo": "fármaco",
    "classe": "N02 — Analgésicos",
    "subclasse": "N02BE — Anilidas (N02BE01)",
    "uso_clinico": "Dor leve a moderada e febre.",
    "mecanismo_acao": "O mecanismo exato não é totalmente elucidado; acredita-se que atue predominantemente no sistema nervoso central, inibindo variantes da ciclo-oxigenase (possivelmente COX-3) e modulando o sistema serotoninérgico descendente de dor, com efeito anti-inflamatório periférico mínimo — o que o diferencia dos AINEs clássicos e explica sua melhor tolerabilidade gastrointestinal.",
    "apresentacoes": [
      "Solução Oral 200 mg/mL (15 mL)",
      "Comprimido 500 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Permetrina",
    "tipo": "fármaco",
    "classe": "P03 — Ectoparasiticidas, incluindo escabicidas, inseticidas e repelentes",
    "subclasse": "P03AC — Piretrinas (P03AC04)",
    "uso_clinico": "Escabiose (sarna) e pediculose.",
    "mecanismo_acao": "Piretroide sintético que atua sobre os canais de sódio voltagem-dependentes dos neurônios de artrópodes, retardando seu fechamento e prolongando a despolarização, o que causa paralisia e morte do parasita (ácaro Sarcoptes scabiei ou piolho). Apresenta baixa toxicidade em mamíferos pela rápida metabolização e menor sensibilidade dos canais de sódio humanos.",
    "apresentacoes": [
      "Loção 1%",
      "Loção 5%"
    ],
    "observacao": null,
    "grupo": "Antiparasitários, Inseticidas e Repelentes",
    "grupo_codigo": "P"
  },
  {
    "farmaco": "Polivitamínico Complexo B",
    "tipo": "fármaco",
    "classe": "A11 — Vitaminas",
    "subclasse": "A11EA — Vitaminas do complexo B, combinações (tiamina, riboflavina, piridoxina, cianocobalamina, entre outras)",
    "uso_clinico": "Prevenção e tratamento de deficiências nutricionais do complexo B; suporte em neuropatias associadas a carência vitamínica.",
    "mecanismo_acao": "As vitaminas do complexo B atuam como cofatores enzimáticos essenciais em vias metabólicas energéticas (ciclo de Krebs, metabolismo de carboidratos e lipídeos) e na síntese de neurotransmissores e mielina, corrigindo deficiências que podem causar neuropatia periférica, anemia e fadiga.",
    "apresentacoes": [
      "Comprimido",
      "Gotas"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Prednisolona",
    "tipo": "fármaco",
    "classe": "H02 — Corticosteroides para uso sistêmico",
    "subclasse": "H02AB — Glicocorticoides (H02AB06)",
    "uso_clinico": "Processos inflamatórios e alérgicos sistêmicos, especialmente em pediatria (formulação líquida).",
    "mecanismo_acao": "Glicocorticoide sintético de potência intermediária que se liga a receptores citoplasmáticos, modulando a transcrição gênica para suprimir a produção de mediadores inflamatórios (citocinas, prostaglandinas) e reduzir o recrutamento de células inflamatórias.",
    "apresentacoes": [
      "Solução Oral 3 mg/mL (60 mL)"
    ],
    "observacao": null,
    "grupo": "Preparações Hormonais Sistêmicas (excl. sexuais)",
    "grupo_codigo": "H"
  },
  {
    "farmaco": "Prednisona",
    "tipo": "fármaco",
    "classe": "H02 — Corticosteroides para uso sistêmico",
    "subclasse": "H02AB — Glicocorticoides (H02AB07)",
    "uso_clinico": "Processos inflamatórios, autoimunes e alérgicos sistêmicos; doenças reumatológicas.",
    "mecanismo_acao": "Pró-fármaco convertido no fígado em prednisolona (forma ativa), que se liga a receptores glicocorticoides citoplasmáticos e modula a transcrição gênica, suprimindo amplamente a resposta imune e inflamatória (redução de citocinas, prostaglandinas, migração leucocitária).",
    "apresentacoes": [
      "Comprimido 5 mg",
      "Comprimido 20 mg"
    ],
    "observacao": null,
    "grupo": "Preparações Hormonais Sistêmicas (excl. sexuais)",
    "grupo_codigo": "H"
  },
  {
    "farmaco": "Prometazina",
    "tipo": "fármaco",
    "classe": "R06 — Anti-histamínicos para uso sistêmico",
    "subclasse": "R06AD — Fenotiazinas (R06AD02)",
    "uso_clinico": "Alergias, náuseas e vômitos, sedação leve pré-operatória.",
    "mecanismo_acao": "Anti-histamínico de 1ª geração (antagonista H1) com significativa penetração no sistema nervoso central, o que confere efeito sedativo pronunciado. Também possui propriedades antimuscarínicas e antagonismo dopaminérgico D2, contribuindo para seu efeito antiemético adicional.",
    "apresentacoes": [
      "Comprimido 25 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Respiratório",
    "grupo_codigo": "R"
  },
  {
    "farmaco": "Propranolol",
    "tipo": "fármaco",
    "classe": "C07 — Beta-bloqueadores",
    "subclasse": "C07AA — Beta-bloqueadores não seletivos (C07AA05)",
    "uso_clinico": "Hipertensão, profilaxia de enxaqueca, tremor essencial, sintomas somáticos da ansiedade, profilaxia de sangramento em hipertensão portal.",
    "mecanismo_acao": "Antagonista não seletivo dos receptores beta-1 e beta-2 adrenérgicos. O bloqueio beta-1 cardíaco reduz frequência e contratilidade; o bloqueio beta-2 (vascular e brônquico) contraindica seu uso em asmáticos. Por atravessar a barreira hematoencefálica, tem eficácia comprovada na profilaxia de enxaqueca e no controle de sintomas somáticos de ansiedade.",
    "apresentacoes": [
      "Comprimido 40 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Salbutamol",
    "tipo": "fármaco",
    "classe": "R03 — Fármacos para doenças obstrutivas das vias aéreas",
    "subclasse": "R03AC — Agonistas beta-2 adrenérgicos seletivos, de ação curta, uso inalatório (R03AC02)",
    "uso_clinico": "Alívio agudo de broncoespasmo na asma e DPOC; broncodilatador de resgate.",
    "mecanismo_acao": "Agonista seletivo dos receptores beta-2 adrenérgicos da musculatura lisa brônquica, ativando a adenilato-ciclase e aumentando o AMPc intracelular, o que promove relaxamento da musculatura lisa e broncodilatação rápida (início de ação em minutos).",
    "apresentacoes": [
      "Aerossol Inalatório 100 mcg/dose"
    ],
    "observacao": null,
    "grupo": "Sistema Respiratório",
    "grupo_codigo": "R"
  },
  {
    "farmaco": "Simeticona",
    "tipo": "fármaco",
    "classe": "A03 — Fármacos para doenças funcionais gastrointestinais",
    "subclasse": "A03AX — Antiflatulentos (A03AX13)",
    "uso_clinico": "Alívio de flatulência e distensão abdominal por excesso de gases.",
    "mecanismo_acao": "Age por ação física de superfície, reduzindo a tensão superficial das bolhas de gás no trato gastrointestinal, o que facilita sua coalescência e eliminação por eructação ou flatulência. Não possui absorção sistêmica nem ação farmacológica no sentido clássico de ligação a receptores.",
    "apresentacoes": [
      "Emulsão Oral 75 mg/mL"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Sinvastatina",
    "tipo": "fármaco",
    "classe": "C10 — Hipolipemiantes",
    "subclasse": "C10AA — Inibidores da HMG-CoA redutase, estatinas (C10AA01)",
    "uso_clinico": "Dislipidemia e prevenção primária/secundária de doença cardiovascular aterosclerótica.",
    "mecanismo_acao": "Inibe competitivamente a HMG-CoA redutase, enzima limitante na síntese hepática de colesterol. A redução do colesterol intracelular hepático estimula a expressão de receptores de LDL na superfície dos hepatócitos, aumentando a captação de LDL circulante e reduzindo seus níveis plasmáticos.",
    "apresentacoes": [
      "Comprimido 20 mg",
      "Comprimido 40 mg"
    ],
    "observacao": null,
    "grupo": "Sistema Cardiovascular",
    "grupo_codigo": "C"
  },
  {
    "farmaco": "Sulfato Ferroso",
    "tipo": "fármaco",
    "classe": "B03 — Antianêmicos",
    "subclasse": "B03AA — Preparações de ferro bivalente por via oral (B03AA07)",
    "uso_clinico": "Prevenção e tratamento de anemia ferropriva.",
    "mecanismo_acao": "Fornece ferro ferroso (Fe2+), absorvido principalmente no duodeno via transportador DMT1, para incorporação à hemoglobina, mioglobina e enzimas dependentes de ferro. A reposição corrige a eritropoiese deficiente característica da anemia ferropriva.",
    "apresentacoes": [
      "Comprimido 40 mg",
      "Solução Oral 125 mg/mL (30 mL)"
    ],
    "observacao": null,
    "grupo": "Sangue e Órgãos Formadores de Sangue",
    "grupo_codigo": "B"
  },
  {
    "farmaco": "Tiamina (Vitamina B1)",
    "tipo": "fármaco",
    "classe": "A11 — Vitaminas",
    "subclasse": "A11DA — Vitamina B1, preparações simples (A11DA01)",
    "uso_clinico": "Prevenção e tratamento de deficiência de tiamina (beribéri, encefalopatia de Wernicke, especialmente em contexto de alcoolismo crônico).",
    "mecanismo_acao": "A tiamina, na forma de tiamina pirofosfato, é cofator essencial de enzimas-chave do metabolismo energético (piruvato desidrogenase, alfa-cetoglutarato desidrogenase, transcetolase), participando do ciclo de Krebs e da via das pentoses. Sua deficiência compromete gravemente o metabolismo energético neuronal, explicando as manifestações neurológicas da carência.",
    "apresentacoes": [
      "Comprimido 300 mg"
    ],
    "observacao": null,
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Amoxicilina",
    "tipo": "fármaco",
    "classe": "J01 — Antibacterianos para uso sistêmico",
    "subclasse": "J01CA — Penicilinas de amplo espectro (J01CA04)",
    "uso_clinico": "Infecções bacterianas de vias respiratórias, otite média, infecções do trato urinário e de pele.",
    "mecanismo_acao": "Inibe a síntese da parede celular bacteriana ao se ligar às proteínas ligadoras de penicilina (PBPs), bloqueando a transpeptidação final da formação do peptidoglicano, o que leva à lise da bactéria por desequilíbrio osmótico. É suscetível à degradação por beta-lactamases bacterianas.",
    "apresentacoes": [
      "Suspensão Oral 250 mg/5 mL",
      "Cápsula 500 mg"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Azitromicina",
    "tipo": "fármaco",
    "classe": "J01 — Antibacterianos para uso sistêmico",
    "subclasse": "J01FA — Macrolídeos (J01FA10)",
    "uso_clinico": "Infecções respiratórias, de pele, e infecções sexualmente transmissíveis (clamídia).",
    "mecanismo_acao": "Liga-se reversivelmente à subunidade ribossômica 50S bacteriana, inibindo a translocação durante a síntese proteica e bloqueando o alongamento da cadeia peptídica. Sua estrutura de azalídeo confere meia-vida tecidual prolongada, permitindo esquemas de curta duração (3-5 dias).",
    "apresentacoes": [
      "Comprimido 500 mg",
      "Suspensão Oral 600 mg/15 mL"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Cefalexina",
    "tipo": "fármaco",
    "classe": "J01 — Antibacterianos para uso sistêmico",
    "subclasse": "J01DB — Cefalosporinas de 1ª geração (J01DB01)",
    "uso_clinico": "Infecções de pele e tecidos moles, infecções do trato urinário não complicadas, faringite.",
    "mecanismo_acao": "Inibe a síntese da parede celular bacteriana ao se ligar às PBPs, de forma análoga às penicilinas, bloqueando a transpeptidação do peptidoglicano. As cefalosporinas de 1ª geração têm espectro predominantemente voltado a Gram-positivos, com atividade limitada contra Gram-negativos.",
    "apresentacoes": [
      "Suspensão Oral 250 mg/5 mL",
      "Cápsula 500 mg"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Ceftriaxona Sódica",
    "tipo": "fármaco",
    "classe": "J01 — Antibacterianos para uso sistêmico",
    "subclasse": "J01DD — Cefalosporinas de 3ª geração (J01DD04)",
    "uso_clinico": "Infecções bacterianas graves e/ou hospitalares: meningite, pneumonia grave, infecções do trato urinário complicadas, gonorreia (uso injetável).",
    "mecanismo_acao": "Inibe a síntese da parede celular bacteriana por ligação às PBPs, com espectro ampliado contra Gram-negativos e maior estabilidade a beta-lactamases em comparação às gerações anteriores, além de boa penetração no líquido cefalorraquidiano, o que fundamenta seu uso em meningites bacterianas.",
    "apresentacoes": [
      "Injetável 500 mg"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Ciprofloxacino",
    "tipo": "fármaco",
    "classe": "J01 — Antibacterianos para uso sistêmico",
    "subclasse": "J01MA — Fluoroquinolonas (J01MA02)",
    "uso_clinico": "Infecções do trato urinário, gastrointestinais e algumas infecções respiratórias e ósseas.",
    "mecanismo_acao": "Inibe a DNA-girase (topoisomerase II) e a topoisomerase IV bacterianas, enzimas essenciais para o superenrolamento e desenovelamento do DNA durante a replicação. O bloqueio dessas enzimas impede a replicação do DNA bacteriano, levando à morte celular (ação bactericida).",
    "apresentacoes": [
      "Comprimido 500 mg"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Claritromicina",
    "tipo": "fármaco",
    "classe": "J01 — Antibacterianos para uso sistêmico",
    "subclasse": "J01FA — Macrolídeos (J01FA09)",
    "uso_clinico": "Infecções respiratórias, de pele, e erradicação de H. pylori (esquema combinado).",
    "mecanismo_acao": "Liga-se à subunidade ribossômica 50S bacteriana, inibindo a translocação durante a síntese proteica, de mecanismo semelhante à azitromicina, porém com maior potencial de interação medicamentosa por inibição do CYP3A4 hepático.",
    "apresentacoes": [
      "Comprimido 500 mg"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Anti-Infecciosos de Uso Sistêmico",
    "grupo_codigo": "J"
  },
  {
    "farmaco": "Solução Otológica (Fluocinolona + Polimixina B + Neomicina + Lidocaína)",
    "tipo": "fármaco (associação)",
    "classe": "S02 — Otológicos",
    "subclasse": "S02CA — Corticosteroides em combinação com anti-infecciosos, uso ótico",
    "uso_clinico": "Otite externa e otite média com perfuração timpânica (uso conforme orientação, pela presença de aminoglicosídeo potencialmente ototóxico).",
    "mecanismo_acao": "A fluocinolona (corticosteroide) reduz a inflamação e o edema local. A polimixina B desorganiza a membrana externa de bactérias Gram-negativas por interação com lipopolissacarídeos, aumentando sua permeabilidade. A neomicina inibe a síntese proteica bacteriana ao se ligar à subunidade ribossômica 30S. A lidocaína bloqueia canais de sódio neuronais, promovendo anestesia local e alívio da dor ótica.",
    "apresentacoes": [
      "Gotas Otológicas"
    ],
    "observacao": "Antibiótico com retenção de receita",
    "grupo": "Órgãos dos Sentidos",
    "grupo_codigo": "S"
  },
  {
    "farmaco": "Amitriptilina",
    "tipo": "fármaco",
    "classe": "N06 — Psicoanalépticos",
    "subclasse": "N06AA — Antidepressivos tricíclicos não seletivos (N06AA09)",
    "uso_clinico": "Transtorno depressivo maior; dor neuropática crônica e profilaxia de enxaqueca (uso off-label em doses baixas).",
    "mecanismo_acao": "Inibe a recaptação de serotonina e noradrenalina na fenda sináptica, aumentando sua disponibilidade. Também bloqueia receptores muscarínicos, histamínicos H1 e alfa-1 adrenérgicos, o que explica seu perfil sedativo, anticolinérgico e de ganho de peso, além de risco de arritmia em superdosagem (bloqueio de canais de sódio cardíacos).",
    "apresentacoes": [
      "Comprimido 25 mg (Cloridrato)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Carbamazepina",
    "tipo": "fármaco",
    "classe": "N03 — Antiepilépticos",
    "subclasse": "N03AF — Derivados da carboxamida (N03AF01)",
    "uso_clinico": "Epilepsia (crises parciais e tônico-clônicas generalizadas); neuralgia do trigêmeo; transtorno bipolar (estabilizador de humor).",
    "mecanismo_acao": "Bloqueia canais de sódio voltagem-dependentes em seu estado inativado, estabilizando a membrana neuronal e reduzindo disparos repetitivos de alta frequência, o que suprime a propagação da atividade epiléptica. É indutor enzimático do citocromo P450, gerando interações medicamentosas relevantes.",
    "apresentacoes": [
      "Comprimido 200 mg"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Carbonato de Lítio",
    "tipo": "fármaco",
    "classe": "N05 — Psicolépticos",
    "subclasse": "N05AN — Lítio (N05AN01)",
    "uso_clinico": "Transtorno bipolar (tratamento agudo da mania e profilaxia de recorrências).",
    "mecanismo_acao": "Mecanismo não totalmente elucidado; envolve inibição da enzima inositol-monofosfatase e modulação da via de sinalização do fosfatidilinositol, além de efeitos sobre a glicogênio-sintase-quinase 3 (GSK-3), influenciando neuroplasticidade e estabilização do humor. Possui índice terapêutico estreito, exigindo monitorização de litemia.",
    "apresentacoes": [
      "Comprimido 300 mg"
    ],
    "observacao": "Psicotrópico com retenção de receita — estreito índice terapêutico",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Clonazepam",
    "tipo": "fármaco",
    "classe": "N03 — Antiepilépticos",
    "subclasse": "N03AE — Derivados benzodiazepínicos (N03AE01)",
    "uso_clinico": "Epilepsia (crises de ausência, mioclônicas); transtornos de ansiedade e pânico (uso controlado pelo risco de dependência).",
    "mecanismo_acao": "Age como modulador alostérico positivo do receptor GABA-A, aumentando a frequência de abertura do canal de cloreto em resposta ao GABA, o que potencializa a inibição neuronal e produz efeitos ansiolíticos, anticonvulsivantes, sedativos e miorrelaxantes.",
    "apresentacoes": [
      "Solução Oral 2,5 mg/mL (Gotas)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Clorpromazina",
    "tipo": "fármaco",
    "classe": "N05 — Psicolépticos",
    "subclasse": "N05AA — Antipsicóticos fenotiazínicos de cadeia alifática (N05AA01)",
    "uso_clinico": "Esquizofrenia e outros transtornos psicóticos; agitação psicomotora; soluço intratável.",
    "mecanismo_acao": "Antagonista dopaminérgico D2 de baixa potência, com bloqueio adicional relevante de receptores histamínicos H1, muscarínicos e alfa-1 adrenérgicos, explicando seu perfil sedativo pronunciado, hipotensão ortostática e efeitos anticolinérgicos, com incidência relativamente menor de efeitos extrapiramidais que os antipsicóticos de alta potência.",
    "apresentacoes": [
      "Comprimido 25 mg (Cloridrato)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Fenitoína",
    "tipo": "fármaco",
    "classe": "N03 — Antiepilépticos",
    "subclasse": "N03AB — Derivados da hidantoína (N03AB02)",
    "uso_clinico": "Epilepsia (crises tônico-clônicas e parciais); status epilepticus.",
    "mecanismo_acao": "Bloqueia canais de sódio voltagem-dependentes em seu estado inativado, de forma uso-dependente, estabilizando a membrana neuronal e limitando disparos repetitivos de alta frequência. Apresenta farmacocinética não linear (cinética de saturação), o que torna o ajuste de dose e a monitorização de níveis séricos particularmente importantes.",
    "apresentacoes": [
      "Comprimido 100 mg"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Fenobarbital",
    "tipo": "fármaco",
    "classe": "N03 — Antiepilépticos",
    "subclasse": "N03AA — Barbitúricos e derivados (N03AA02)",
    "uso_clinico": "Epilepsia (crises tônico-clônicas generalizadas e parciais), especialmente em contextos de baixo custo/acesso limitado a alternativas mais modernas.",
    "mecanismo_acao": "Age como modulador alostérico positivo do receptor GABA-A, aumentando a duração de abertura do canal de cloreto (diferente dos benzodiazepínicos, que aumentam a frequência), potencializando a inibição neuronal. Em doses altas, pode ativar diretamente o canal mesmo na ausência de GABA, o que contribui para seu risco de depressão respiratória em superdosagem.",
    "apresentacoes": [
      "Solução Oral 40 mg/mL (Gotas)",
      "Comprimido 100 mg"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Imipramina",
    "tipo": "fármaco",
    "classe": "N06 — Psicoanalépticos",
    "subclasse": "N06AA — Antidepressivos tricíclicos não seletivos (N06AA02)",
    "uso_clinico": "Transtorno depressivo maior; enurese noturna em crianças (uso off-label consagrado).",
    "mecanismo_acao": "Inibe a recaptação de serotonina e noradrenalina na fenda sináptica. Também bloqueia receptores muscarínicos, histamínicos H1 e alfa-1 adrenérgicos, com perfil de efeitos adversos anticolinérgicos e cardiovasculares semelhante ao da amitriptilina, exigindo cautela em superdosagem.",
    "apresentacoes": [
      "Comprimido 25 mg (Cloridrato)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Nortriptilina",
    "tipo": "fármaco",
    "classe": "N06 — Psicoanalépticos",
    "subclasse": "N06AA — Antidepressivos tricíclicos não seletivos (N06AA10)",
    "uso_clinico": "Transtorno depressivo maior; dor neuropática crônica.",
    "mecanismo_acao": "Metabólito ativo da amitriptilina; inibe a recaptação de noradrenalina de forma mais seletiva que a serotonina, com perfil anticolinérgico e sedativo geralmente mais brando que o composto original, embora ainda compartilhe os riscos cardiovasculares da classe em superdosagem.",
    "apresentacoes": [
      "Cápsula 25 mg (Cloridrato)",
      "Cápsula 50 mg (Cloridrato)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Periciazina",
    "tipo": "fármaco",
    "classe": "N05 — Psicolépticos",
    "subclasse": "N05AC — Antipsicóticos fenotiazínicos piperidínicos (N05AC01)",
    "uso_clinico": "Transtornos psicóticos e do comportamento, agitação, distúrbios de conduta.",
    "mecanismo_acao": "Antagonista dopaminérgico D2 com bloqueio adicional de receptores alfa-adrenérgicos, histamínicos e muscarínicos, produzindo efeito sedativo e antipsicótico com perfil de efeitos extrapiramidais moderado, dose-dependente.",
    "apresentacoes": [
      "Solução Oral 1% Adulto (Gotas)",
      "Solução Oral 4% Infantil (Gotas)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Risperidona",
    "tipo": "fármaco",
    "classe": "N05 — Psicolépticos",
    "subclasse": "N05AX — Outros antipsicóticos, antipsicótico atípico (N05AX08)",
    "uso_clinico": "Esquizofrenia, transtorno bipolar (episódios maníacos), irritabilidade associada ao autismo.",
    "mecanismo_acao": "Antagonista misto de receptores dopaminérgicos D2 e serotoninérgicos 5-HT2A, com maior afinidade relativa por 5-HT2A. Esse antagonismo combinado reduz sintomas positivos e, em parte, negativos da psicose, com incidência de efeitos extrapiramidais menor que os antipsicóticos típicos, embora com risco relevante de hiperprolactinemia e ganho de peso.",
    "apresentacoes": [
      "Comprimido 1 mg",
      "Solução Oral 1 mg/mL (30 mL)"
    ],
    "observacao": "Psicotrópico com retenção de receita",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Valproato de Sódio",
    "tipo": "fármaco",
    "classe": "N03 — Antiepilépticos",
    "subclasse": "N03AG — Derivados do ácido graxo (ácido valproico) (N03AG01)",
    "uso_clinico": "Epilepsia (amplo espectro: ausências, mioclônicas, tônico-clônicas); transtorno bipolar; profilaxia de enxaqueca.",
    "mecanismo_acao": "Mecanismo multifatorial: bloqueia canais de sódio voltagem-dependentes de forma uso-dependente, aumenta a disponibilidade de GABA (inibindo sua degradação pela GABA-transaminase e estimulando sua síntese) e modula canais de cálcio tipo T. Essa ação em múltiplas vias explica seu amplo espectro de eficácia anticonvulsivante. Contraindicado na gestação pelo risco teratogênico elevado.",
    "apresentacoes": [
      "Xarope 50 mg/mL (100 mL)"
    ],
    "observacao": "Psicotrópico com retenção de receita — contraindicado na gestação",
    "grupo": "Sistema Nervoso",
    "grupo_codigo": "N"
  },
  {
    "farmaco": "Insulina NPH",
    "tipo": "fármaco",
    "classe": "A10 — Fármacos usados no diabetes",
    "subclasse": "A10AC — Insulinas e análogos de ação intermediária (A10AC01)",
    "uso_clinico": "Diabetes mellitus tipo 1 e tipo 2 (esquema basal), quando necessário controle glicêmico com insulina de ação intermediária.",
    "mecanismo_acao": "Insulina humana suspensa com protamina, o que retarda sua absorção subcutânea e prolonga sua ação (início ~2-4h, duração 12-18h). Liga-se ao receptor de insulina (tirosina-quinase) nas células-alvo, promovendo translocação de transportadores GLUT4 à membrana e aumentando a captação celular de glicose, além de suprimir a gliconeogênese hepática.",
    "apresentacoes": [
      "Caneta 3 mL",
      "Frasco 10 mL"
    ],
    "observacao": "Programa Especial Diabetes",
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  },
  {
    "farmaco": "Insulina Regular",
    "tipo": "fármaco",
    "classe": "A10 — Fármacos usados no diabetes",
    "subclasse": "A10AB — Insulinas e análogos de ação rápida (A10AB01)",
    "uso_clinico": "Diabetes mellitus tipo 1 e tipo 2 (correção de hiperglicemia pré-prandial, esquemas de infusão contínua, emergências como cetoacidose diabética).",
    "mecanismo_acao": "Insulina humana solúvel de ação rápida (início ~30 min, pico 2-3h, duração 5-8h), que se liga ao receptor de insulina, ativando cascata de sinalização intracelular que promove translocação de GLUT4, aumento da captação periférica de glicose e supressão da produção hepática de glicose.",
    "apresentacoes": [
      "Caneta 3 mL",
      "Frasco 10 mL"
    ],
    "observacao": "Programa Especial Diabetes",
    "grupo": "Trato Alimentar e Metabolismo",
    "grupo_codigo": "A"
  }
];
