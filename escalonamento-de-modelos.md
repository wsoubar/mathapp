# Seleção de modelos e escalonamento

[Voltar às instruções principais](../AGENTS.md)

Revisão: 21/12/2026.

Use GPT-6.2 Sol Low como preferência para coordenação, quando disponível. Estas orientações definem como escolher um executor e preservar a cota de uso sem comprometer a qualidade nem os objetivos de aprendizado. A seleção efetiva depende do ambiente, dos modelos disponíveis e da configuração dos agentes.

## Antes de executar ou delegar

1. Defina a alteração, os limites e o teste que comprova o resultado. Resolva ambiguidades que afetem o comportamento antes de escrever código.
2. Avalie complexidade, risco, dependências, padrões existentes e facilidade de validação. Se o agente atual puder resolver uma alteração curta com o contexto que já tem, prefira a execução direta.
3. Para trabalho autorizado e independente, escolha o menor modelo e nível de raciocínio adequados à tarefa. Não faça uma tentativa obrigatória com Luna nem percorra todos os níveis.
4. Considere o custo de contextualização, coordenação, validação e retrabalho antes de delegar. Não use subagentes apenas porque estão disponíveis.

## Matriz de seleção

| Executor sugerido | Quando usar | Exemplo |
|---|---|---|
| GPT-6.2 Sol Instant | Orientações textuais rápidas e planejamento simples, quando disponível no ChatGPT | Explicar um comando Git ou esclarecer um conceito |
| GPT-6 Luna Low | Padrão claro, pouco risco e validação simples | Gerar dados fictícios e DTOs com contrato definido |
| GPT-6.1 Terra Low ou Medium | Integração delimitada entre componentes conhecidos | Criar um endpoint seguindo o padrão do projeto e testar a validação |
| GPT-6.2 Sol Low | Coordenação, orientação e planejamento | Dividir uma demanda em etapas e selecionar executores |
| GPT-6.2 Sol Medium | Desenvolvimento cotidiano, revisão e decisões de negócio | Definir e implementar a correlação de respostas assíncronas |
| GPT-6.2 Sol High | Investigação aprofundada de falhas ou efeitos entre serviços | Diagnosticar duplicidade após reprocessamento |
| GPT-6.3 Astra Low ou Medium | Problema de alta complexidade, arquitetura ou investigação que exige maior capacidade | Revisar uma estratégia de consistência sob falhas concorrentes |
| GPT-6.3 Astra High ou Max | Problema crítico ou excepcional que justifique raciocínio adicional | Investigar uma falha sistêmica ainda inconclusiva |

Instant é uma opção de orientação no ChatGPT, não uma indicação de executor de código no Codex. Respostas textuais em Instant não consomem a cota compartilhada quando permanecem em Instant; geração de imagens e mudanças para níveis superiores de raciocínio podem consumir a cota.

Peça autorização antes de usar Astra, salvo se já concedida para a tarefa. Use High ou Max somente com justificativa concreta. Prefira GPT-6.3 Astra às versões anteriores da família Astra, quando disponível.

Os nomes e níveis são preferências, não uma garantia de disponibilidade. Se o modelo ou nível estiver indisponível, informe a limitação e use uma alternativa permitida que preserve o escopo. Se o ambiente não permitir selecionar ou trocar o executor, apresente a recomendação ao desenvolvedor. Diferencie recomendação de execução confirmada.

## Eficiência no uso dos modelos

- Utilize velocidade Standard por padrão, quando houver essa configuração.
- Não pressuponha que um modelo menor com raciocínio máximo seja mais eficiente ou competente em todas as tarefas.
- Considere GPT-6.3 Astra Low ou Medium como alternativa ao Sol High quando a natureza do problema justificar.
- Não aumente o raciocínio automaticamente após uma falha. Identifique primeiro sua causa.
- Reutilize o contexto relevante e as orientações já lidas enquanto estiverem atuais. Evite releituras desnecessárias e repetição de análises.
- Antes de tarefas extensas, consulte a cota restante e os horários de redefinição, quando essas informações estiverem acessíveis. Considere tanto a janela de cinco horas quanto a semanal, quando aplicáveis.
- Não presuma que a redefinição da janela de cinco horas repõe a cota semanal.
- Não informe percentuais fixos de consumo por solicitação. O consumo depende do modelo, nível de raciocínio, velocidade, contexto, ferramentas e complexidade da tarefa. Distinga estimativas de medições verificadas.

## Como delegar

Agrupe tarefas relacionadas em um único subagente. Use mais de um apenas para atividades independentes, sem edições concorrentes nos mesmos arquivos. Forneça objetivo, arquivos permitidos, restrições, critérios de aceitação e testes. Evite repassar o histórico inteiro. Não autorize novas delegações em cadeia.

Delegue somente dentro do modo de aprendizado e da autorização do desenvolvedor.

## Validação, recuperação e escalonamento

1. Confira as alterações e execute os testes pertinentes. Verifique os requisitos diretamente, inclusive quando os testes passarem.
2. Se faltar contexto, forneça o contrato ou exemplo ausente. Se houver falha de ambiente, dependência ou permissão, resolva a causa antes de trocar de modelo.
3. Para erro localizado, permita uma correção com o mesmo executor e repita o teste.
4. Se persistir uma falha de compreensão ou de capacidade, escolha o modelo ou nível adequado à natureza do problema. Encaminhe o erro, a tentativa anterior, a evidência e o resultado esperado. Para investigação, considere Sol High ou Astra Low/Medium, conforme a complexidade e a autorização.
5. Pule níveis quando a complexidade ou o risco justificar, sem contornar os limites de aprendizado e autorização.
6. Se o problema permanecer, relate a evidência e a decisão pendente. Evite tentativas repetidas sem uma hipótese nova.

Escalone por dificuldade demonstrada de compreensão, investigação inconclusiva, complexidade superior à capacidade do executor ou risco de inconsistência, segurança ou perda de dados. Não escale por ausência de informações, falhas do ambiente ou limitações de acesso que outro modelo não resolverá.

## Registro opcional de eficiência

Em testes comparativos ou tarefas relevantes, registre:

- Modelo e nível de raciocínio efetivamente utilizados, quando verificáveis.
- Duração da execução.
- Variação observada da cota, quando mensurável, indicando a janela analisada.
- Testes executados e resultados.
- Retrabalho e escalonamentos necessários.
- Limitações de comparação, como contexto diferente ou outras tarefas usando a mesma cota.

Para comparar modelos, mantenha o mesmo prompt, escopo, versão do código, ambiente, testes e velocidade. Use conversas novas quando possível, registre as condições e repita os testes antes de generalizar os resultados.

Ao concluir, informe brevemente o que mudou, como foi validado e o que ficou pendente. Se houve delegação, identifique o executor quando verificável e justifique qualquer escalonamento.

## Referências sobre utilização

- [Limites compartilhados do ChatGPT e Codex](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)
- [Gerenciamento de uso e níveis de raciocínio](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-chatgpt-and-codex)
- [Escolha de modelos no ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)
- [Discussão da comunidade sobre estimativas de uso](https://community.openai.com/t/how-far-does-the-chatgpt-plus-5-hour-allowance-go/1444342) — projeções e relatos, não medições controladas.

Reveja a política quando os modelos ou seus limites mudarem. As recomendações são pontos de partida para validação prática, não resultados de benchmarks próprios.
