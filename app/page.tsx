"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Check, ChevronDown, HeartHandshake, Scale, Users } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

// 高級感のあるイージング
const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

// フェードインコンポーネント
const FadeIn = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ ...transition, delay }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // スクロールに応じたパララックス効果
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-gold-main selection:text-black overflow-x-hidden">
      {/* 1. フィルムノイズ（全体に質感を出す） */}
      <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.04] mix-blend-overlay">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      {/* Hero Section */}
      <section
        ref={containerRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* 背景画像（スローモーションズーム） */}
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=2070&auto=format&fit=crop)",
            }}
          />
          {/* リッチなグラデーションオーバーレイ */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#050505] z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] z-10 opacity-80" />
        </motion.div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-[-5vh]">
          {/* 日本語メインコピー：Missionの3要素を直球で伝える */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
              filter: "blur(10px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="font-mincho text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#b38728] drop-shadow-sm pb-6"
          >
            負けても笑える
            <br />
            最高の空間
          </motion.h1>

          {/* サブコピー：Vision（ポーカーを楽しめる未来）を具体化 */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-6 font-mincho text-lg md:text-2xl text-white tracking-widest leading-loose"
          >
            思考する快感と、熱狂の共有
            <br className="md:hidden" />
            <br className="hidden md:block" />
            大阪に創る、大人のための究極のポーカー体験
          </motion.p>

          {/* ボタン：創業メンバー」への招待状にする */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-16"
          >
            <ButtonLink href="https://camp-fire.jp/" variant="gold">
              創業メンバーになる
            </ButtonLink>
          </motion.div>
        </div>

        {/* スクロールダウンインジケーター */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-gold-main/50"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="py-32 px-6 relative">
        {/* 背景装飾 */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url(https://images.unsplash.com/photo-1511196044526-c4e9c0e81fdb?q=80&w=2070&auto=format&fit=crop)] bg-cover bg-fixed bg-center opacity-20 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <div className="mb-16">
              <span className="font-cinzel text-gold-main/60 tracking-[0.5em] text-sm uppercase block mb-4">
                Philosophy
              </span>
              <h2 className="font-cinzel text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                Our Mission
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative p-1">
              {/* 光る枠線 */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-main/30 to-transparent rounded-xl blur-sm" />
              <div className="relative bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/5 rounded-xl p-12 md:p-20 shadow-2xl">
                <p className="font-mincho text-xl md:text-2xl leading-loose text-gray-300">
                  <span className="block mb-12 text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#b38728] font-bold">
                    「たくさんの人が
                    <br />
                    ポーカーを楽しめる未来」を創る。
                  </span>
                  <span className="block space-y-6">
                    <span className="block">
                      運だけの勝負ではなく、
                      <br />
                      知的なスポーツとしてのポーカーを。
                    </span>
                    <span className="block text-white">
                      私たちは、公平で透明なルール運営と、
                      <br />
                      初心者から上級者までが互いにリスペクトし合える
                    </span>
                    <span className="block text-gold-main pt-4">
                      最高のコミュニティを提供します。
                    </span>
                  </span>
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 bg-[#080808] relative overflow-hidden">
        {/* 装飾的な円形グラデーション */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-main/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn>
            <div className="text-center mb-24">
              <span className="font-cinzel text-gold-main/60 tracking-[0.5em] text-sm uppercase block mb-4">
                Values
              </span>
              <h2 className="font-cinzel text-4xl md:text-6xl text-white mb-6">
                Our Features
              </h2>
              <p className="font-mincho text-gray-400 tracking-widest">
                私たちが提供する3つの価値
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Scale,
                title: "Fairness",
                titleJa: "公平性",
                desc: "現役プロディーラーによる、厳格かつクリーンなゲーム進行。",
                details: [
                  "プロフェッショナルなディーラー",
                  "透明性の高いルール運営",
                  "公平なゲーム環境",
                ],
              },
              {
                icon: HeartHandshake,
                title: "Hospitality",
                titleJa: "おもてなし",
                desc: "初めてチップに触れる瞬間を最高の思い出に。丁寧な講習とサポート。",
                details: [
                  "初心者向け丁寧な講習",
                  "個別サポート対応",
                  "安心して楽しめる環境",
                ],
              },
              {
                icon: Users,
                title: "Exclusive",
                titleJa: "特別感",
                desc: "IT技術を用いた戦績管理と、戦略を語り合える上質な空間。",
                details: [
                  "IT技術による戦績管理",
                  "戦略を語り合える空間",
                  "上質なコミュニティ",
                ],
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.2}>
                <div className="group h-full p-8 md:p-10 border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                  {/* ホバー時の光 */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-main/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="mb-8 inline-flex p-4 rounded-full bg-[#0a0a0a] border border-white/10 group-hover:border-gold-main/50 transition-colors">
                    <item.icon className="w-8 h-8 text-gold-main" />
                  </div>
                  <h3 className="font-cinzel text-2xl text-white mb-2 group-hover:text-gold-main transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-mincho text-xs text-gray-500 mb-6 tracking-widest uppercase">
                    {item.titleJa}
                  </p>
                  <p className="font-mincho text-gray-300 leading-relaxed mb-8 border-l-2 border-gold-main/30 pl-4">
                    {item.desc}
                  </p>
                  <ul className="space-y-3">
                    {item.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 font-mincho text-sm text-gray-500 group-hover:text-gray-400 transition-colors"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-main/50" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Returns Section */}
      <section className="py-32 px-6 relative">
        <div className="absolute inset-0 z-0 bg-[#050505]" />
        <div className="absolute inset-0 z-0 opacity-20 bg-[url(https://www.transparenttextures.com/patterns/cubes.png)]" />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn>
            <div className="text-center mb-24">
              <span className="font-cinzel text-gold-main/60 tracking-[0.5em] text-sm uppercase block mb-4">
                Crowdfunding
              </span>
              <h2 className="font-cinzel text-4xl md:text-6xl text-white mb-6">
                Be the First Member
              </h2>
              <p className="font-mincho text-gray-400 tracking-widest">
                クラウドファンディング限定の特別なオファー
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* 1. ワンコイン */}
            <ReturnCard
              delay={0.1}
              price="500"
              title="とにかく応援！ワンコインプラン"
              features={["感謝のサンクスメール", "活動報告（進捗状況）"]}
            />

            {/* 2. 初回無料 */}
            <ReturnCard
              delay={0.2}
              price="3,000"
              title="初回エントリー無料チケット"
              highlight="お試し価格！"
              features={[
                "施設利用（エントリー）無料 × 1",
                "有効期限：オープンから6ヶ月間",
              ]}
            />

            {/* 3. ドリンク */}
            <ReturnCard
              delay={0.3}
              price="5,000"
              title="ドリンクチケットセット（10杯分）"
              features={["ドリンクチケット × 10枚", "有効期限：なし"]}
            />

            {/* 4. 回数券 */}
            <ReturnCard
              delay={0.4}
              price="10,000"
              title="12,000円分 ゲームエントリー回数券"
              features={[
                "施設利用割引券（1k）× 12枚",
                "有効期限：オープンから1年間",
              ]}
            />

            {/* 5-7. 3つのカードを3列に配置 */}
            <div className="md:col-span-3 lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 5. プレオープン - Special Style */}
              <ReturnCard
                delay={0.5}
                price="10,000"
                title="シークレット・プレオープン参加権"
                isSpecial
                limit="限定20名"
                features={[
                  "プレオープン招待状 × 1枚",
                  "開催：2026年4月予定",
                  "ゲーム・軽食・ドリンク込",
                ]}
              />

              {/* 6. VIP - Special Style */}
              <ReturnCard
                delay={0.6}
                price="30,000"
                title="3ヶ月間入場無料 初代VIP会員パス"
                isSpecial
                limit="限定20名"
                features={[
                  "VIP会員パス（記名式）",
                  "3ヶ月間入場料完全無料",
                  "優先ウェイティング",
                ]}
              />

              {/* 7. VIP - Special Style */}
              <ReturnCard
                delay={0.65}
                price="100,000"
                title="キング・オブ・パトロン （富豪）プラン"
                isSpecial
                limit="限定5名"
                features={[
                  "店舗にお名前を掲出（ネーミングライツ）",
                  "最高級シャンパン（ドン・ペリニヨン等）1本",
                  "年間フリーパス（1年間入場料無料）",
                ]}
              />
            </div>

            {/* 8. 富豪 - Premium Style */}
            <div className="md:col-span-2 lg:col-span-4 mt-8">
              <ReturnCard
                delay={0.7}
                price="300,000"
                title="The King of Kings（石油王）プラン"
                isPremium
                limit="限定1名"
                features={[
                  "【ブラックカード】永年入場無料パス（最優先入場権）",
                  "最高級シャンパン「アルマンド」1本",
                  "あなたの冠トーナメント「〇〇CUP」開催権",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-black text-center relative z-10">
        <h2 className="font-cinzel text-3xl text-transparent bg-clip-text bg-gradient-to-r from-[#bf953f] via-[#fcf6ba] to-[#b38728] mb-6 tracking-widest">
          OFFICIAL POKER PROJECT
        </h2>
        <p className="font-mincho text-sm text-gray-500 mb-12 tracking-widest">
          大阪某所 開業準備中
        </p>
        <div className="text-gray-700 text-xs font-sans tracking-wider">
          &copy; 2025 Project Owner. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

// リターンカードコンポーネント
function ReturnCard({
  delay,
  price,
  title,
  highlight,
  features,
  isSpecial,
  isPremium,
  limit,
}: {
  delay?: number;
  price: string;
  title: string;
  highlight?: string;
  features: string[];
  isSpecial?: boolean;
  isPremium?: boolean;
  limit?: string;
}) {
  const isKing = isPremium;

  return (
    <FadeIn delay={delay}>
      <div
        className={`h-full flex flex-col relative group transition-all duration-500
                ${
                  isKing
                    ? "bg-gradient-to-br from-gray-900 to-black border border-gold-main/30 p-10"
                    : isSpecial
                    ? "bg-[#0a0a0a] border border-gold-main/30 p-8"
                    : "bg-white/[0.02] border border-white/10 p-6 hover:bg-white/[0.04] hover:border-white/20"
                }
            `}
      >
        {/* 輝きエフェクト */}
        {isKing && (
          <div className="absolute inset-0 bg-gradient-to-t from-gold-main/10 via-transparent to-transparent opacity-50" />
        )}

        {limit && (
          <div
            className={`absolute top-0 right-0 px-4 py-1 text-xs font-bold font-cinzel
                        ${
                          isKing
                            ? "bg-gold-main text-black"
                            : "bg-white/10 text-white"
                        }
                    `}
          >
            {limit}
          </div>
        )}

        {highlight && (
          <div className="text-gold-main text-xs font-bold font-cinzel tracking-wider mb-2">
            {highlight}
          </div>
        )}

        <h3
          className={`font-cinzel text-white mb-6 ${
            isKing ? "text-3xl" : "text-xl"
          }`}
        >
          {title}
        </h3>

        <div className="mb-8">
          <span
            className={`font-cinzel ${
              isKing ? "text-5xl text-gold-main" : "text-3xl text-white"
            }`}
          >
            ¥{price}
          </span>
        </div>

        <div className="flex-1">
          <ul className="space-y-4">
            {features.map((f: string, i: number) => (
              <li
                key={i}
                className="flex gap-3 text-sm text-gray-400 font-mincho"
              >
                <Check
                  className={`w-4 h-4 flex-shrink-0 ${
                    isKing ? "text-gold-main" : "text-gray-500"
                  }`}
                />
                <span className={isKing ? "text-gray-300" : ""}>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <ButtonLink
            href="https://camp-fire.jp/"
            variant={isKing ? "gold" : "outline"}
          >
            {isKing ? "王座を手に入れる" : "支援する"}
          </ButtonLink>
        </div>
      </div>
    </FadeIn>
  );
}

function ButtonLink({
  href,
  children,
  variant = "outline",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "outline" | "gold";
}) {
  const baseStyles =
    "relative w-full group overflow-hidden py-4 px-8 text-center font-cinzel tracking-wider text-sm font-bold transition-all duration-300 block";

  // アウトラインボタン（通常）
  if (variant === "outline") {
    return (
      <Link
        href={href}
        className={`${baseStyles} border border-white/20 text-white hover:text-black hover:border-white`}
      >
        <span className="relative z-10">{children}</span>
        <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />
      </Link>
    );
  }

  // ゴールドボタン（強調）
  return (
    <Link
      href={href}
      className={`${baseStyles} border border-gold-main text-gold-main hover:text-black`}
    >
      <span className="relative z-10">{children}</span>
      {/* キラッと光るエフェクト */}
      <div className="absolute inset-0 bg-gold-main transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
    </Link>
  );
}
