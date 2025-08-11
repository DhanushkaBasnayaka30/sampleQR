
import { v4 as uuidv4 } from "uuid";
import { QRCodeCanvas } from "qrcode.react";
import WebApp from "./WebApp";

const App = () => {
	let uniqueId = localStorage.getItem("uniqueId");
	if (!uniqueId) {
		uniqueId = uuidv4();
		localStorage.setItem("uniqueId", uniqueId);
	}
	const mobileAppUrl = `http://localhost:5173/${uniqueId}`;

	return (
		<>
			<div
				className="w-full h-screen flex flex-col gap-y-12 justify-center items-center overflow-hidden"
				style={{ textAlign: "center" }}>
				<h3>Scan this QR Code</h3>
				<QRCodeCanvas value={mobileAppUrl} size={256} />
				<p>
					Or open this URL: <a href={mobileAppUrl}>{mobileAppUrl}</a>
				</p>
				<div>
					<WebApp />
				</div>
			</div>
		</>
	);
};

export default App;
