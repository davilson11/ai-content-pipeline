import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

dotenv.config();

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Módulo 1: Pesquisa de tema
async function pesquisarTema(tema) {
  console.log(`\n🔍 Módulo 1: Pesquisando sobre "${tema}"...`);
  
  const response = await client.messages.create({
    model: 'claude-haiku-20240307',
    max_tokens: 500,
    messages: [{
      role: 'user',
      content: `Pesquise e liste os 5 principais pontos sobre: ${tema}. Seja objetivo e direto.`
    }]
  });
  
  console.log('✅ Pesquisa concluída!');
  return response.content[0].text;
}

// Módulo 2: Geração de conteúdo
async function gerarConteudo(pesquisa) {
  console.log('\n✍️ Módulo 2: Gerando post...');
  
  const response = await client.messages.create({
    model: 'claude-haiku-20240307',
    max_tokens: 800,
    messages: [{
      role: 'user',
      content: `Com base nessa pesquisa:\n${pesquisa}\n\nEscreva um post para Instagram engajante e educativo.`
    }]
  });
  
  console.log('✅ Conteúdo gerado!');
  return response.content[0].text;
}

// Módulo 3: Otimização
async function otimizarConteudo(post) {
  console.log('\n🚀 Módulo 3: Otimizando post...');
  
  const response = await client.messages.create({
    model: 'claude-haiku-20240307',
    max_tokens: 800,
    messages: [{
      role: 'user',
      content: `Otimize esse post para máximo engajamento, adicione emojis e hashtags relevantes:\n${post}`
    }]
  });
  
  console.log('✅ Otimização concluída!');
  return response.content[0].text;
}

// Pipeline principal
async function executarPipeline() {
  const tema = 'desenvolvimento web com inteligência artificial';
  
  console.log('🤖 Iniciando AI Content Pipeline...');
  
  const pesquisa = await pesquisarTema(tema);
  const post = await gerarConteudo(pesquisa);
  const postFinal = await otimizarConteudo(post);
  
  console.log('\n📄 POST FINAL:');
  console.log('═'.repeat(50));
  console.log(postFinal);
  console.log('═'.repeat(50));
  console.log('\n✅ Pipeline concluído com sucesso!');
}

executarPipeline();
