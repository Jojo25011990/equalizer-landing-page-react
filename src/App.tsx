//  *** Types - Platform, Link and Equalizer ***
type DownloadPlatform = {
	id: "ios" | "android";
	text: string;
	href: string;
	icon: string;
};

type SocialLink = {
	id: string;
	text: string;
	href: string;
};

type EqualizerData = {
	header: {
		logo: string;
		title: string;
		description: string;
		pattern: string;
	};
	main: {
		appImage: string;
		pattern: string;
		title: string;
		description: string;
		price: {
			amount: string;
			duration: string;
		};
		downloads: DownloadPlatform[];
	};
	footer: {
		logo: string;
		copyright: string;
		supportText: string;
		email: string;
		socialLinks: SocialLink[];
	};
};
//  *** End of Types - Platform, Link and Equalizer ***

// *** Data ***
const equalizerData: EqualizerData = {
	header: {
		logo: "./assets/logo.svg",
		title: "We make your music sound extraordinary.",
		description:
			"A system audio equalizer specifically designed for Android and iOS. Freely tune the way your music sounds with a professional grade parametric EQ & volume mixer. Control bass, mids, treble, gain control, reverb, and more!",
		pattern: "./assets/bg-pattern-1.svg",
	},

	main: {
		appImage: "./assets/illustration-app.png",
		pattern: "./assets/bg-pattern-2.svg",
		title: "Premium EQ",
		description:
			"Get expert-level control with a robust equalizer, volume mixer, and spatial audio. Take your listening experience to a whole new level and access all our incredible features!",

		price: {
			amount: "$4",
			duration: "/ month",
		},

		downloads: [
			{
				id: "ios",
				text: "iOS Download",
				href: "#",
				icon: "./assets/icon-apple.svg",
			},
			{
				id: "android",
				text: "Android Download",
				href: "#",
				icon: "./assets/icon-android.svg",
			},
		],
	},

	footer: {
		logo: "./assets/logo.svg",
		copyright: "All rights reserved © Equalizer 2021",
		supportText:
			"Have any problems? Contact us via social media or email us at",
		email: "equalizer@example.com",

		socialLinks: [
			{
				id: "facebook",
				text: "Facebook",
				href: "https://www.facebook.com/",
			},
			{
				id: "instagram",
				text: "Instagram",
				href: "https://www.instagram.com/web.animations.and.effects/",
			},
			{
				id: "twitter",
				text: "Twitter",
				href: "https://twitter.com/",
			},
		],
	},
};
// *** End of Data ***

// *** App ***
function App() {
	const { header, main, footer } = equalizerData;

	return (
		<div className="relative mx-auto flex w-full max-w-360 flex-col overflow-hidden">
			{/* Background Decoration */}
			<picture className="pointer-events-none absolute left-0 top-0 -z-10 w-full">
				<source
					media="(max-width: 450px)"
					srcSet="./assets/bg-main-mobile.png"
				/>
				<source
					media="(max-width: 800px)"
					srcSet="./assets/bg-main-tablet.png"
				/>
				<img
					src="./assets/bg-main-desktop.png"
					alt="Background main pattern"
					className="w-full"
				/>
			</picture>
			{/* End of Background Decoration */}

			{/* Header */}
			<header
				className="relative mx-auto w-full max-w-280 px-0 py-16
                max-[1180px]:px-12 max-[770px]:pb-52 
                max-[530px]:px-7 max-[530px]:pt-0"
			>
				<div className="mb-32">
					<img src={header.logo} alt="Equalizer logo" />
				</div>

				<div
					className="absolute -right-40 -top-20 w-full max-w-78
                    max-[1180px]:right-0
                    max-[530px]:hidden"
				>
					<img src={header.pattern} alt="" className="w-full" />
				</div>

				<h1
					className="relative z-50 mb-10 max-w-232 text-[88px] font-bold leading-none tracking-[-1px]
                    max-[1180px]:w-103 max-[1180px]:text-[64px]
                    max-[530px]:text-[50px]"
				>
					{header.title}
				</h1>

				<p
					className="max-w-184 text-[20px] leading-normal
                   max-[1180px]:max-w-126
                    max-[530px]:text-[18px]"
				>
					{header.description}
				</p>
			</header>
			{/* End of Header */}

			{/* Main */}
			<main
				className="mx-auto w-280 py-50
                max-[1180px]:w-auto
               `max-[770px]:mt-50 ax-[770px]:px-12.5 max-[770px]:py-12.5"
			>
				<section
					className="relative flex h-150 w-full max-w-280
                    items-center justify-end gap-8 rounded-xl bg-[#191826]
                    pr-16 z-10
                    max-[1180px]:gap-0
                    max-[770px]:h-275 max-[770px]:flex-col
                    max-[770px]:rounded-[10px] max-[770px]:pr-0"
				>
					{/* Background Decoration */}
					<div
						className="absolute left-1/2 top-0 z-20 -translate-x-1/2
                        max-[850px]:left-0 max-[850px]:translate-x-0"
					>
						<img src={main.pattern} alt="" />
					</div>
					{/* End of Background Decoration */}

					{/* App Image */}
					<div
						className="relative z-50 mb-50 flex h-158
                        w-full max-w-lg justify-center
                        max-[1180px]:w-89
                        max-[770px]:mb-20"
					>
						<img
							src={main.appImage}
							alt="Equalizer application illustration"
							className="h-160.5 w-92.95
                            max-[1180px]:h-139 max-[1180px]:w-67.5"
						/>
					</div>
					{/* End of App Image */}

					<div
						className="relative z-50 mt-50 h-158
                        w-full max-w-lg rounded-2xl bg-[#fa7453]
                        p-14
                        max-[1180px]:w-89 max-[1180px]:p-12
                        max-[770px]:mt-0 max-[770px]:rounded-b-[10px]
                        max-[770px]:rounded-t-none"
					>
						<h2 className="mb-6.25 text-[40px] font-bold leading-[1.1]">
							{main.title}
						</h2>

						<p
							className="mb-10 text-[20px] leading-normal
                            max-[1180px]:text-[18px]"
						>
							{main.description}
						</p>

						<p className="mb-12 flex items-center gap-4">
							<span className="text-[64px] font-bold leading-[1.1]">
								{main.price.amount}
							</span>

							<span className="leading-normal">
								{main.price.duration}
							</span>
						</p>

						<div className="flex flex-col">
							{main.downloads.map((download) => (
								<a
									key={download.id}
									href={download.href}
									target="_blank"
									rel="noopener noreferrer"
									className={`mb-4 flex h-16 max-w-100
                                    items-center justify-center gap-3 rounded-xl
                                    text-[18px] font-bold
                                    transition-colors duration-300
                                    ${
										download.id === "ios"
											? "bg-[#191826] text-[#fcfaf9] hover:bg-[#66e2dc] hover:text-[#191826]"
											: "bg-[#fcfaf9] text-[#191826] hover:bg-[#ffb964]"
									}`}
								>
									<img
										src={download.icon}
										alt=""
										className="h-5 w-4.5"
									/>

									{download.text}
								</a>
							))}
						</div>
					</div>
				</section>
			</main>
			{/* End of Main */}

			{/* Footer */}
			<footer
				className="mx-auto flex w-full max-w-280
                flex-wrap items-center justify-between
                py-16 pb-20
                max-[1180px]:px-10
                max-[780px]:px-10
                max-[530px]:flex-nowrap max-[530px]:flex-col
                max-[530px]:items-start max-[530px]:gap-6
                max-[530px]:px-7 max-[530px]:py-0"
			>
				{/* Footer logo */}
				<div
					className="self-start max-[780px]:mb-5 max-[780px]:mr-24
                    max-[530px]:mb-0 max-[530px]:mr-0"
				>
					<img src={footer.logo} alt="Equalizer logo" />
				</div>
				{/* End of Footer logo */}

				{/* Footer Content - Text */}
				<div
					className="w-full max-w-140 text-[16px] leading-normal
                    max-[780px]:order-2
                    max-[530px]:order-0"
				>
					<p>{footer.copyright}</p>

					<p>
						{footer.supportText}{" "}
						<a
							href={`mailto:${footer.email}`}
							className="font-bold transition-colors
                            hover:text-[#fa7453]"
						>
							{footer.email}
						</a>
					</p>
				</div>
				{/* End of Footer Content - Text */}

				{/* Social Links */}
				<nav
					className="flex max-[780px]:self-end
                    max-[530px]:self-start"
				>
					<ul className="flex items-center justify-center gap-8">
						{footer.socialLinks.map((social) => (
							<li key={social.id}>
								<a
									href={social.href}
									aria-label={social.text}
									target="_blank"
									rel="noopener noreferrer"
									className="transition-colors hover:text-[#fa7453]"
								>
									{social.text}
								</a>
							</li>
						))}
					</ul>
				</nav>
				{/* End of Social Links */}
			</footer>
			{/* End of Footer */}
		</div>
	);
}
// *** End of App ***

export default App;
