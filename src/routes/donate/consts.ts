type Network = {
	address: string;
	trustWalletId: number;
	ledgerLiveName: string;
	metaMaskChainId?: number;
};

const iban = "ES3101829003990206087791";
const bic = "BBVAESMM";

const networks = {
	eth: {
		address: "0xE3e548ae4f1f74195857084ED335EF89C29Ce43c",
		trustWalletId: 60,
		ledgerLiveName: "ethereum",
		metaMaskChainId: 1,
	},
	tron: {
		address: "THgEkWLWJsLFJ5FfQFCasF1zbwJNLHyrkF",
		trustWalletId: 195,
		ledgerLiveName: "tron",
	},
	btc: {
		address: "bc1q6l065yaa6zc2p4798rc9fcyud8mmny8sk8995f",
		trustWalletId: 0,
		ledgerLiveName: "bitcoin",
	},
	ltc: {
		address: "ltc1qnvzl0zgcg22tm269a6ny95ept93l6009348y3c",
		trustWalletId: 2,
		ledgerLiveName: "litecoin",
	},
} as const satisfies Record<string, Network>;

type NetworkName = keyof typeof networks;

type Token = {
	network: NetworkName;
	contract: string;
	ledgerLiveName: string;
};

const tokens = {
	usdtErc20: {
		network: "eth",
		contract: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
		ledgerLiveName: "ethereum/erc20/usd_tether__erc20_",
	},
	usdtTrc20: {
		network: "tron",
		contract: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
		ledgerLiveName: "tron/trc20/tr7nhqjekqxgtci8q8zy4pl8otszgjlj6t",
	},
} as const satisfies Record<string, Token>;

export type ClickToPay = Partial<
	Record<"trustWallet" | "metaMask" | "ledgerLive", string>
>;

const clickToPayCoin = (
	networkName: NetworkName,
	token?: Token,
): ClickToPay => {
	const { address, trustWalletId, ledgerLiveName, metaMaskChainId }: Network =
		networks[networkName];
	return {
		trustWallet: `https://link.trustwallet.com/send?asset=c${trustWalletId}${token ? `_t${token.contract}` : ""}&address=${address}`,
		...(metaMaskChainId && {
			metaMask: token
				? `https://link.metamask.io/send/${token.contract}@${metaMaskChainId}/transfer?address=${address}`
				: `https://link.metamask.io/send/${address}@${metaMaskChainId}`,
		}),
		ledgerLive: `ledgerlive://send?currency=${token?.ledgerLiveName ?? ledgerLiveName}&recipient=${address}`,
	};
};

const clickToPayToken = (token: keyof typeof tokens) =>
	clickToPayCoin(tokens[token].network, tokens[token]);

type Donation = {
	name: string;
	preferred?: boolean;
	address: string;
	subtitle?: string;
	clickToPay?: ClickToPay;
	coins: ("tether" | "tron" | "ethereum" | "iban" | "bitcoin" | "litecoin")[];
};

export const donations: Donation[] = [
	{
		name: "USDT TRC-20",
		preferred: true,
		address: networks.tron.address,
		clickToPay: clickToPayToken("usdtTrc20"),
		coins: ["tether", "tron"],
	},
	{
		name: "USDT ERC-20",
		address: networks.eth.address,
		clickToPay: clickToPayToken("usdtErc20"),
		coins: ["tether", "ethereum"],
	},
	{
		name: "IBAN",
		address: iban,
		subtitle: `Swift/BIC code: ${bic}`,
		coins: ["iban"],
	},
	{
		name: "Bitcoin",
		address: networks.btc.address,
		clickToPay: clickToPayCoin("btc"),
		coins: ["bitcoin"],
	},
	{
		name: "Ethereum",
		address: networks.eth.address,
		clickToPay: clickToPayCoin("eth"),
		coins: ["ethereum"],
	},
	{
		name: "Litecoin",
		address: networks.ltc.address,
		clickToPay: clickToPayCoin("ltc"),
		coins: ["litecoin"],
	},
];
