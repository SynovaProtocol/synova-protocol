/**
 * examples/agent-quickstart.ts
 *
 * Quickstart pour déployer et suivre un agent autonome SYNOVA
 * sur Solana avec @solana/web3.js et @synova/sdk.
 */

import { Connection, Keypair } from '@solana/web3.js';
import { SynovaClient } from '@synova/sdk';

async function main() {
  // 1️⃣ Connexion à Solana
  const connection = new Connection('https://api.mainnet-beta.solana.com');

  // 2️⃣ Chargement du wallet
  // ⚠️ Remplace le tableau vide par ton secret key en Uint8Array
  const wallet = Keypair.fromSecretKey(
    new Uint8Array([
      // 0, 0, 0, ...   <-- à remplacer par ta vraie clé
    ])
  );

  // 3️⃣ Initialisation du client SYNOVA
  const client = new SynovaClient({
    connection,
    wallet,
  });

  console.log('🔗 Connected to SYNOVA on Solana');

  // 4️⃣ Création / déploiement d’un agent autonome
  const agent = await client.agents.create({
    name: 'Trading Agent Alpha',
    model: 'synova-v1',
    capabilities: ['market_analysis', 'pattern_recognition'],
    stake: 1000, // SYNOVA tokens
    learningRate: 0.01,
  });

  console.log('🤖 Agent deployed:');
  console.log('   ID:', agent.id);
  console.log('   Address:', agent.publicKey.toString());

  // 5️⃣ Souscription aux évènements de l’agent
  agent.on('prediction', (data: unknown) => {
    console.log('📊 New prediction:', data);
  });

  agent.on('learning', (metrics: unknown) => {
    console.log('🧠 Learning metrics:', metrics);
  });

  // 6️⃣ Récupération du statut de l’agent
  const status = await agent.getStatus();
  console.log('📈 Agent status:', status);

  console.log('✅ SYNOVA agent is now active and learning in real time.');
}

// Lancement du script
main().catch((err) => {
  console.error('❌ Error running SYNOVA agent:', err);
  process.exit(1);
});
