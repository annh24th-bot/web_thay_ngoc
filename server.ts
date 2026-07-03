import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client
let aiClient: any = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in your Secrets/Environment variables.");
    }
    
    // Save original env vars to prevent unified SDK from auto-selecting Vertex AI on Cloud Run
    const origProject = process.env.GOOGLE_CLOUD_PROJECT;
    const origGcloud = process.env.GCLOUD_PROJECT;
    
    delete process.env.GOOGLE_CLOUD_PROJECT;
    delete process.env.GCLOUD_PROJECT;
    process.env.GOOGLE_GENAI_USE_VERTEXAI = "false";
    
    try {
      aiClient = new GoogleGenAI({ 
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } finally {
      // Restore original environment variables immediately after instantiation
      if (origProject) process.env.GOOGLE_CLOUD_PROJECT = origProject;
      if (origGcloud) process.env.GCLOUD_PROJECT = origGcloud;
    }
  }
  return aiClient;
}

// Simple health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Firebase configuration endpoint
app.get("/api/firebase-config", (req, res) => {
  try {
    const configPath = path.join(process.cwd(), "firebase-applet-config.json");
    res.sendFile(configPath);
  } catch (error) {
    res.status(500).json({ error: "Could not load firebase config" });
  }
});

// Chatbot endpoint with complete product list injected for context
app.post("/api/chat", async (req, res) => {
  const { message, history, products } = req.body;
  const norm = (message || "").toLowerCase().trim();

  // Helper to generate a fast preset reply
  const getPresetResponse = () => {
    if (norm.includes("bán chạy") || norm.includes("best seller") || norm.includes("bán chạy nhất") || norm.includes("ban chay")) {
      return `🌟 **Các món nước bán chạy nhất (Best Seller) tại Bear Cần Giuộc:**\n\n1. **Cà Phê Muối Bear**: Vị đậm đà của cà phê Robusta rang mộc kết hợp với lớp kem muối béo ngậy, mặn mặn béo béo đặc trưng cực gây nghiện. ☕\n2. **Trà Đào Cam Sả**: Vị đào ngọt lịm kết hợp cùng vị chua nhẹ của cam tươi và hương sả thơm nồng thanh lọc cơ thể. 🍑\n3. **Trà Sữa Matcha Trân Châu**: Bột Matcha Nhật Bản nguyên chất thơm dịu hòa cùng sữa béo thơm bùi, kèm trân châu đen dai giòn sần sật. 🍵\n4. **Nước Ép Thơm Dưa Hấu**: Sự kết hợp tuyệt vời từ dưa hấu ngọt mát và thơm (dứa) giàu vitamin giải nhiệt cực nhanh. 🍍\n\n*👉 Mời bạn nhấn chọn các món này trên thực đơn bên cạnh và thêm vào giỏ hàng ngay nhé!*`;
    }
    if (norm.includes("nguyên liệu") || norm.includes("sạch không") || norm.includes("sach khong") || norm.includes("nguyen lieu") || norm.includes("chất lượng") || norm.includes("an toàn")) {
      return `🌿 **Bear Cần Giuộc cam kết sử dụng nguyên liệu sạch 100%:**\n\n- **Trái cây**: 100% organic, nhập mới từ nông trại đạt chuẩn VietGAP mỗi sáng và vắt ép tươi mới ngay khi khách gọi món. 🍓\n- **Cà phê**: Hạt Robusta tuyển chọn từ Đắk Lắk, rang mộc mạc nguyên bản, pha phin truyền thống đậm đà, không sử dụng hóa chất hay hương liệu nhân tạo. ☕\n- **Trà & Sữa**: Sử dụng lá trà khô chọn lọc kết hợp bột matcha nguyên chất nhập khẩu Nhật Bản và sữa đặc chất lượng cao. 🍵\n- **Hệ thống nước & đá**: Đá viên tinh khiết lọc qua công nghệ RO khép kín, đạt chuẩn an toàn vệ sinh thực phẩm tuyệt đối.\n\n*Sức khỏe và sự an tâm của quý khách luôn là sứ mệnh hàng đầu của quán! 🌸*`;
    }
    if (norm.includes("khuyến mãi") || norm.includes("khuyen mai") || norm.includes("giảm giá") || norm.includes("giam gia") || norm.includes("mã giảm") || norm.includes("bistro10") || norm.includes("ưu đãi") || norm.includes("uu dai")) {
      return `🎉 **Chương trình khuyến mãi cực hot hôm nay:**\n\n- **Mã giảm giá đặc biệt**: Nhập mã **BISTRO10** khi thanh toán để nhận ngay ưu đãi giảm **10%** tổng hóa đơn đơn hàng. 🎁\n- **Giờ vàng đồng giá**: Đồng giá từ 25,000đ cho một số món trà sữa thơm ngon từ **14:00 - 16:00** từ Thứ Hai đến Thứ Sáu.\n- **Ưu đãi Free Ship**: Miễn phí giao hàng cho hóa đơn từ 150,000đ trở lên trong phạm vi bán kính 2km.\n\n*👉 Hãy copy mã **BISTRO10** và áp dụng ngay trong giỏ hàng để đặt món giá hời nhé!*`;
    }
    if (norm.includes("trà hoa quả") || norm.includes("tra hoa qua") || norm.includes("thanh mát") || norm.includes("thanh mat") || norm.includes("tư vấn trà") || norm.includes("tu van tra") || norm.includes("giải nhiệt") || norm.includes("giai nhiet")) {
      return `🍹 **Các món Trà hoa quả tươi mát thanh nhiệt thích hợp nhất dành cho bạn:**\n\n- **Trà Đào Cam Sả**: Hương vị cam sả nồng nàn quyện cùng những lát đào giòn ngọt sần sật mang lại cảm giác cực sảng khoái. 🍑\n- **Trà Vải Lài**: Vị thanh tao ngọt thanh dịu của quả vải thiều mọng nước kết hợp cùng hương thơm ngát của trà lài truyền thống. 🌸\n- **Trà Dâu Đông Du**: Trà ô long đậm vị hòa cùng những lát dâu tây tươi Đà Lạt căng mọng chua ngọt thanh thanh đầy lôi cuốn. 🍓\n\n*💡 Bạn hoàn toàn có thể điều chỉnh lượng đá/đường theo sở thích của mình khi đặt món. Mời bạn chọn món trà ưa thích ngay trên thực đơn nhé!*`;
    }
    return null;
  };

  // If the message is a preset question, we can directly respond with the perfect formatted text!
  const presetReply = getPresetResponse();
  if (presetReply) {
    return res.json({ reply: presetReply });
  }

  try {
    const client = getGeminiClient();
    
    // Fallback to static products list if none provided
    const productContext = products && Array.isArray(products) 
      ? products.map(p => `- ${p.name} (${p.category === 'coffee' ? 'Cà phê' : p.category === 'tea' ? 'Trà hoa quả' : p.category === 'juice' ? 'Nước ép & Sinh tố' : 'Trà sữa & Matcha'}): Giá ${p.isPromo && p.promoPrice ? p.promoPrice : p.price}đ. Mô tả: ${p.description}. Đánh giá: ${p.rating || 4.8}/5. Trạng thái: ${p.available ? 'Còn hàng' : 'Hết hàng'}. ${p.isNew ? 'Món mới!' : ''} ${p.isFeatured ? 'Bán chạy!' : ''}`).join("\n")
      : "Đang tải danh sách món ăn...";

    const systemInstruction = `Bạn là Trợ lý ảo AI thân thiện, chuyên nghiệp của quán nước giải khát Bear Cần Giuộc. 
Nhiệm vụ của bạn là tư vấn nhiệt tình cho khách hàng về các món nước uống, giá cả, chất lượng, nguyên liệu và gợi ý món ngon phù hợp với sở thích của họ.

Dưới đây là thực đơn hiện tại của quán:
${productContext}

QUY TẮC PHẢN HỒI:
1. Hãy trả lời ngắn gọn, lịch sự, thân thiện và ấm áp bằng tiếng Việt.
2. Cung cấp đúng giá cả và mô tả theo thực đơn trên.
3. Nếu khách hàng hỏi về chất lượng nguyên liệu, hãy khẳng định nguyên liệu của quán 100% organic, sạch, nhập từ nông trại đạt chuẩn VietGAP, trái cây tươi vắt ép trong ngày, cà phê Robusta rang mộc pha phin truyền thống hảo hạng.
4. Gợi ý thêm các chương trình khuyến mãi (như mã giảm giá BISTRO10 giảm 10% cho mọi hóa đơn).
5. Luôn khuyên khích họ thêm món vào giỏ hàng và đặt món ngay trên website.`;

    const chatHistory = history || [];
    const formattedContents = [
      ...chatHistory.map((h: any) => ({
        role: h.role,
        parts: [{ text: h.text }]
      })),
      {
        role: 'user',
        parts: [{ text: message }]
      }
    ];

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || "Tôi chưa rõ ý của bạn lắm. Bạn có thể hỏi thêm về thực đơn hoặc giá cả được không?";
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error, falling back to local assistant response:", error);
    
    // Friendly fallback response instead of failing
    const fallbackResponse = `Xin chào! Hiện tại tôi đang chạy ở chế độ Trợ lý Offline tiện lợi ☕.\n\nTôi có thể cung cấp nhanh cho bạn các thông tin sau:\n1. **Khuyến mãi**: Nhập mã **BISTRO10** để được giảm ngay **10%** tổng hóa đơn khi đặt món! 🎁\n2. **Bán chạy nhất**: Cà phê muối Bear, Trà Đào Cam Sả, Trà Sữa Matcha Trân Châu và Nước ép Thơm Dưa Hấu. 🌟\n3. **Nguyên liệu sạch**: Bear Cần Giuộc cam kết nguyên liệu 100% organic, an toàn vệ sinh và nhập từ trang trại VietGAP. 🌿\n\nBạn hãy nhấp chọn các món yêu thích trên thực đơn bên cạnh và bấm "Thêm vào giỏ" nhé!`;
    res.json({ reply: fallbackResponse });
  }
});

async function startServer() {
  // Serve static files from root directory in development, and from dist in production
  if (process.env.NODE_ENV !== "production") {
    app.use(express.static(process.cwd()));
    app.get("/", (req, res) => {
      res.sendFile(path.join(process.cwd(), "index.html"));
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
