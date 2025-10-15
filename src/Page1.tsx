export function sayHello(name: string) {
	return `Hello ${name} motherfucker`;
}

export function Avatar({
	name,
	avatarUrl,
	age,
	backgroundColor = "#ebe9e9ff",
}: {
	name: string;
	avatarUrl: string;
	age: number;
	backgroundColor?: string;
}) {
	return (
		<article
			style={{
				display: "flex",
				alignItems: "center",
				gap: 10,
				padding: 12,
				backgroundColor: backgroundColor,
				borderRadius: 4,
			}}
		>
			<img
				alt="ma belle femme"
				src={avatarUrl}
				style={{
					maxWidth: 50,
					borderRadius: 8,
				}}
			/>
			<span
				style={{
					fontSize: 24,
					fontWeight: "bold",
				}}
			>
				{name}
			</span>
			<span
				style={{
					fontSize: 24,
					fontWeight: "bold",
				}}
			>
				{age}
			</span>
		</article>
	);
}
