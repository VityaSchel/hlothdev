<script lang="ts">
	import "@fontsource-variable/sofia-sans-condensed";
	import PrivacyRightsCard from "../PrivacyRightsCard.svelte";
	import CloseSubpageLink from "../CloseSubpageLink.svelte";
	import PrivacyRelatedProjectCard from "./PrivacyRelatedProjectCard.svelte";
	import PrivateContactMethod from "./PrivateContactMethod.svelte";
	import PageMetadata from "#lib/widgets/PageMetadata.svelte";
	import { profile } from "#lib/profile.ts";
	import { siteUrl, subdomainUrl, torDomain } from "#lib/utils.ts";
	import { morphName } from "#lib/view-transition.svelte.ts";
	import sessionNativeIcon from "#showcase/session-native/logo-square-xs.webp?no-inline";
	import sessionJsIcon from "#showcase/session-js/logo-square-xs.webp?no-inline";
	import onsRegistryIcon from "#showcase/ons-registry/logo-square-xs.webp?no-inline";
	import sessionWebIcon from "#showcase/session-web/logo-square-xs.webp?no-inline";
	import vanityIdGeneratorIcon from "#showcase/session-vanity-id-generator/logo-square-xs.webp?no-inline";
	import botsDirectoryIcon from "#showcase/session-bots-directory/logo-square-xs.webp?no-inline";
</script>

<PageMetadata
	name="How I support digital privacy rights"
	description="Privacy Is A Human Right. I’m committed to make privacy not just a feature, but a foundation. I build for people who understand it’s a right worth fighting for."
/>
<PrivacyRightsCard>
	<div
		class="content-container relative z-1 h-full gap-8 overflow-auto
			rounded-[13px] p-8 px680:flex px680:gap-4 lg:gap-8"
		style:--morph-name="privacy-rights-content"
		style:view-transition-name={morphName("privacy-rights-content")}
	>
		<div
			class="mb-8 flex min-w-0 flex-1 flex-col justify-between gap-2 px680:mb-0
				lg:w-auto lg:min-w-auto lg:flex-auto"
		>
			<nav
				class="top-0 left-0 z-1 flex shrink-0 items-center gap-8 px680:sticky"
			>
				<CloseSubpageLink />
				<span class="text-sm tracking-[-0.03px] text-[#4D4D4D] lg:text-base">
					Photo by <a
						href="https://unsplash.com/@srhhrbch"
						class="font-medium"
						target="_blank"
						rel="nofollow noreferrer noopener"
					>
						Siarhei Horbach
					</a>
				</span>
			</nav>
			<div
				class="pt-3 focus-scrollable px680:overflow-auto
					px680:mask-t-from-[max(95%,100%-1.5rem)]
					px680:contrast-more:mask-none"
			>
				<div
					class="content flex max-w-full flex-col font-compact-display
						leading-4.75 font-medium lg:w-100 px1150:w-125 px1300:w-137.5
						px1380:w-152.5"
				>
					<h1
						class="mb-2 font-extra-condensed text-4xl font-extrabold uppercase
							px1380:text-5xl"
					>
						Privacy Is A Human Right
					</h1>
					<h2
						class="mb-4 w-70 max-w-full font-condensed text-xl leading-6
							font-bold px1380:w-max px1380:text-2xl"
					>
						I’m committed to make privacy not just a feature, but a foundation.
					</h2>
					<p>
						To me, privacy is a fundamental human right — non-negotiable, deeply
						personal, and essential for freedom and dignity in the digital age.
						I deeply believe that people deserve control over their data, their
						conversations, and their identities.
					</p>
					<p>
						I contribute to a privacy-focused, end-to-end encrypted Session
						messenger that keeps communication secure and people connected using
						decentralized network. All my open source projects reflect the same
						philosophy.
					</p>
					<p class="wrap-break-word">
						Trusting your data to cloud means trusting whoever hosts it. I
						prefer self-hosting on infrastructure that I can control. Same
						mindset shapes my approach to web: I make websites that respect
						visitors’ decision to enable JavaScript, design them with privacy in
						mind and host some of them in the Tor onion network under the <a
							href="http://{torDomain}/me"
							rel="nofollow noreferrer noopener"
							class="font-semibold break-all">{torDomain}</a
						> domain.
					</p>
					<p>
						I build for people who care about their digital lives, who
						understand that privacy isn’t a trend.
						<br />
						It’s a right worth fighting for.
					</p>
				</div>
			</div>
		</div>
		<div
			class="flex w-auto max-w-full min-w-0 flex-1 flex-col gap-3.75
				focus-scrollable px680:overflow-auto px680:pl-4 lg:w-135 lg:min-w-auto
				lg:flex-auto"
			role="complementary"
		>
			{#snippet heading(text: string)}
				<h2
					class="text-center text-lg leading-5 font-semibold
						tracking-[-0.0075em] px1300:text-xl"
				>
					{text}
				</h2>
			{/snippet}
			{@render heading(
				"My contributions to E2EE decentralized Session Messenger",
			)}
			<div class="mb-2 flex shrink-0 flex-col items-center gap-2">
				<div class="grid w-full shrink-0 grid-cols-1 gap-2 lg:grid-cols-2">
					<PrivacyRelatedProjectCard
						icon={sessionNativeIcon}
						link={subdomainUrl("git", "/hloth/session-native")}
						name="Session Native"
						caption="Native Session macOS client written in Swift"
					/>
					<PrivacyRelatedProjectCard
						icon={sessionJsIcon}
						link="/showcase/session-js"
						name="Session.js"
						caption="The first bot framework for Session built with Bun"
					/>
					<PrivacyRelatedProjectCard
						icon={onsRegistryIcon}
						link={subdomainUrl("git", "/hloth/ons-registry")}
						name="ONS Registry"
						caption="Blockchain data exploring tool & registry"
					/>
					<PrivacyRelatedProjectCard
						icon={sessionWebIcon}
						link={subdomainUrl("git", "/hloth/session-web")}
						name="Session Web"
						caption="Session client running in a web browser"
					/>
					<PrivacyRelatedProjectCard
						icon={vanityIdGeneratorIcon}
						link="https://session-id.pages.dev/"
						name="Vanity ID Generator"
						caption="Client-side tool generating vanity Session account IDs"
					/>
					<PrivacyRelatedProjectCard
						icon={botsDirectoryIcon}
						link={subdomainUrl("git", "/hloth/session-bots-directory")}
						name="Bots Directory"
						caption="Directory of Session bots, built with Remix"
					/>
				</div>
				<a
					href="https://session.community/"
					target="_blank"
					rel="noopener noreferrer"
					class="rounded-full border border-[#bbbbbf] bg-white px-4 py-1
						font-medium tracking-tight focus-sm-dark"
				>
					View more
				</a>
			</div>
			{@render heading("Ways to contact me securely")}
			<div class="grid grid-cols-3 gap-2 lg:flex lg:justify-center">
				<PrivateContactMethod
					link={profile.links.matrix.href}
					name="Matrix"
					preferred
				>
					{#snippet icon()}
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
							<!-- Icon from Tabler Icons by Paweł Kuna - https://github.com/tabler/tabler-icons/blob/master/LICENSE -->
							<path
								fill="none"
								stroke="currentColor"
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 3H3v18h1m16 0h1V3h-1M7 9v6m5 0v-3.5a2.5 2.5 0 1 0-5 0v.5m10 3v-3.5a2.5 2.5 0 1 0-5 0v.5"
							/>
						</svg>
					{/snippet}
				</PrivateContactMethod>
				<PrivateContactMethod link={profile.links.email.href} name="Email">
					{#snippet icon()}
						<svg
							viewBox="0 0 22 16"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M2 16C1.45 16 0.979333 15.8043 0.588 15.413C0.196667 15.0217 0.000666667 14.5507 0 14V2C0 1.45 0.196 0.979333 0.588 0.588C0.98 0.196666 1.45067 0.000666667 2 0H18C18.55 0 19.021 0.196 19.413 0.588C19.805 0.98 20.0007 1.45067 20 2V5.975H18V4L10 9L2 4V14H14V16H2ZM10 7L18 2H2L10 7ZM17 16C16.7167 16 16.4793 15.904 16.288 15.712C16.0967 15.52 16.0007 15.2827 16 15V12C16 11.7167 16.096 11.4793 16.288 11.288C16.48 11.0967 16.7173 11.0007 17 11V10C17 9.45 17.196 8.97933 17.588 8.588C17.98 8.19667 18.4507 8.00067 19 8C19.5493 7.99933 20.0203 8.19533 20.413 8.588C20.8057 8.98067 21.0013 9.45133 21 10V11C21.2833 11 21.521 11.096 21.713 11.288C21.905 11.48 22.0007 11.7173 22 12V15C22 15.2833 21.904 15.521 21.712 15.713C21.52 15.905 21.2827 16.0007 21 16H17ZM18 11H20V10C20 9.71667 19.904 9.47933 19.712 9.288C19.52 9.09667 19.2827 9.00067 19 9C18.7173 8.99933 18.48 9.09533 18.288 9.288C18.096 9.48067 18 9.718 18 10V11Z"
								fill="currentColor"
							/>
						</svg>
					{/snippet}
				</PrivateContactMethod>
				<PrivateContactMethod link={siteUrl("/pgp")} name="My PGP key">
					{#snippet icon()}
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14">
							<!-- Icon from Streamline by Streamline - https://creativecommons.org/licenses/by/4.0/ -->
							<g
								fill="none"
								stroke="currentColor"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path
									d="M11 5.5H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1m-.5 0V4a3.5 3.5 0 1 0-7 0v1.5"
								/>
								<path d="M7 10a.5.5 0 1 0 0-1a.5.5 0 0 0 0 1" />
							</g>
						</svg>
					{/snippet}
				</PrivateContactMethod>
			</div>
		</div>
	</div>
</PrivacyRightsCard>

<style>
	.content-container {
		background-image: linear-gradient(
			to bottom,
			rgba(255, 255, 255, 0.7) 45%,
			rgba(255, 255, 255, 0)
		);

		@media (min-width: 680px) {
			background-image: linear-gradient(
				to right,
				rgba(255, 255, 255, 0.7),
				rgba(255, 255, 255, 0.7) 45%,
				rgba(255, 255, 255, 0) 55%,
				rgba(255, 255, 255, 0) 100%
			);
		}

		@media (min-width: 1024px) {
			background-image: radial-gradient(
				circle farthest-side at bottom left,
				rgba(255, 255, 255, 1),
				rgba(255, 255, 255, 0.5) calc((610px + 32px) * 0.66),
				rgba(255, 255, 255, 0) calc(610px + 32px)
			);
		}

		.content {
			p {
				letter-spacing: -0.03em;
				font-weight: 500;

				& + p {
					margin-top: 16px;
				}
			}
		}
	}
</style>
