import { useState } from "react";
import { Gift, Coins } from "lucide-react";

// Example rewards data
const rewards = [
  { id: 1, name: "T-Shirt", cost: 200, image: "/images/tshirt.png" },
  { id: 2, name: "Water Bottle", cost: 150, image: "/images/bottle.png" },
  { id: 3, name: "Notebook", cost: 100, image: "/images/notebook.png" },
  { id: 4, name: "Sticker Pack", cost: 50, image: "/images/stickers.png" },
];

export default function Rewards() {
  // Get user's actual coin balance from localStorage or default to 180
  const getUserCoins = () => {
    const savedUser = localStorage.getItem('xshare_user_session');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      return user.points || 180;
    }
    return 180;
  };

  const [coins, setCoins] = useState(getUserCoins());

  const handleRedeem = (cost: number) => {
    if (coins >= cost) {
      setCoins(coins - cost);
      alert("Redeemed successfully!");
    } else {
      alert("Not enough coins");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Gift className="w-6 h-6" /> Rewards
        </h1>
        <div className="inline-flex items-center gap-2 text-lg font-semibold bg-white border-2 border-gray-200 rounded-full px-4 py-2 shadow-sm">
          <Coins className="w-5 h-5 text-yellow-500" /> {coins} Coins
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {rewards.map((reward) => (
          <div
            key={reward.id}
            className="rounded-2xl shadow-md bg-white p-4 flex flex-col items-center"
          >
            <img
              src={reward.image}
              alt={reward.name}
              className="w-24 h-24 object-contain mb-3"
            />
            <h2 className="text-lg font-semibold">{reward.name}</h2>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <Coins className="w-4 h-4 text-yellow-500" /> {reward.cost}
            </p>
            <button
              className={`mt-3 w-full px-4 py-2 rounded-lg text-white font-medium ${
                coins >= reward.cost
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
              disabled={coins < reward.cost}
              onClick={() => handleRedeem(reward.cost)}
            >
              {coins >= reward.cost ? "Redeem" : "Not enough coins"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
