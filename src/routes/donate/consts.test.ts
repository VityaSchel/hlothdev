import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { donations } from "./consts";

const signedList = readFileSync(
	path.join(import.meta.dirname, "../../../static/donate-pgp-signed.txt"),
	"utf8",
);

const signedLabels: Record<string, string> = {
	"USDT TRC-20": "[PREFERRED] Tether Tron (USDT TRC-20)",
	"USDT ERC-20": "Tether Ethereum (USDT ERC-20)",
	IBAN: "IBAN (EUR)",
	Bitcoin: "Bitcoin (BTC)",
	Ethereum: "Ethereum (ETH)",
	Litecoin: "Litecoin (LTC)",
};

const donationNamed = (name: string) => {
	const donation = donations.find((donation) => donation.name === name);
	assert.ok(donation, `There is no ${name} card`);
	return donation;
};

for (const { name, address, subtitle, clickToPay } of donations) {
	test(`${name} card matches the PGP signed list`, () => {
		const details = [address, subtitle].filter(Boolean).join("\n");
		assert.ok(
			signedList.includes(`\n${signedLabels[name]}:\n${details}\n`),
			`static/donate-pgp-signed.txt does not list ${details} for ${name}`,
		);
	});

	test(`${name} wallet links pay to the address on the card`, () => {
		for (const link of Object.values(clickToPay ?? {}))
			assert.ok(link.includes(address), link);
	});
}

test("the page shows every entry of the PGP signed list", () => {
	assert.deepEqual(
		donations.map(({ name }) => signedLabels[name]),
		signedList.match(/^.+(?=:\n)/gm),
	);
});

test("USDT links name the Tether contracts", () => {
	const tron = donationNamed("USDT TRC-20");
	const ethereum = donationNamed("USDT ERC-20");
	assert.deepEqual(tron.clickToPay, {
		trustWallet: `https://link.trustwallet.com/send?asset=c195_tTR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t&address=${tron.address}`,
		ledgerLive: `ledgerlive://send?currency=tron/trc20/tr7nhqjekqxgtci8q8zy4pl8otszgjlj6t&recipient=${tron.address}`,
	});
	assert.deepEqual(ethereum.clickToPay, {
		trustWallet: `https://link.trustwallet.com/send?asset=c60_t0xdAC17F958D2ee523a2206206994597C13D831ec7&address=${ethereum.address}`,
		metaMask: `https://link.metamask.io/send/0xdAC17F958D2ee523a2206206994597C13D831ec7@1/transfer?address=${ethereum.address}`,
		ledgerLive: `ledgerlive://send?currency=ethereum/erc20/usd_tether__erc20_&recipient=${ethereum.address}`,
	});
});

test("the MetaMask link for Ethereum names mainnet", () => {
	const { address, clickToPay } = donationNamed("Ethereum");
	assert.equal(
		clickToPay?.metaMask,
		`https://link.metamask.io/send/${address}@1`,
	);
});
