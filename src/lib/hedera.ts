import { AccountId, Client, PrivateKey, TopicId, TopicMessageSubmitTransaction } from "@hiero-ledger/sdk";

export type EvidenceAnchor = {
  algorithm: "SHA-256";
  hash: string;
  schemaVersion: string;
};

export function buildEvidenceMessage(input: EvidenceAnchor) {
  if (!/^[a-f0-9]{64}$/i.test(input.hash)) throw new Error("Invalid SHA-256 fingerprint");
  if (!/^[a-z0-9._-]{1,32}$/i.test(input.schemaVersion)) throw new Error("Invalid schema version");
  const message = JSON.stringify({
    type: "belo-trustops.evidence.v1",
    algorithm: input.algorithm,
    hash: input.hash.toLowerCase(),
    schemaVersion: input.schemaVersion.slice(0, 32),
  });
  if (new TextEncoder().encode(message).length > 1024) throw new Error("HCS message exceeds 1024 bytes");
  return message;
}

export async function submitEvidenceToHedera(input: EvidenceAnchor) {
  const accountId = process.env.HEDERA_ACCOUNT_ID;
  const privateKey = process.env.HEDERA_PRIVATE_KEY;
  const topicId = process.env.HEDERA_TOPIC_ID;
  if (!accountId || !privateKey || !topicId || process.env.HEDERA_NETWORK !== "testnet") {
    throw new Error("Hedera Testnet credentials and topic are not configured");
  }

  const client = Client.forTestnet();
  try {
    client.setOperator(AccountId.fromString(accountId), PrivateKey.fromString(privateKey));
    const message = buildEvidenceMessage(input);
    const transaction = await new TopicMessageSubmitTransaction()
      .setTopicId(TopicId.fromString(topicId))
      .setMessage(message)
      .execute(client);
    const receipt = await transaction.getReceipt(client);
    return {
      topicId,
      transactionId: transaction.transactionId.toString(),
      status: receipt.status.toString(),
      message,
    };
  } finally {
    client.close();
  }
}
