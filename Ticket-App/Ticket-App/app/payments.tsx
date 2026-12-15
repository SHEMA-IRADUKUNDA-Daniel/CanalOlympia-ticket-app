import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Animated,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import BackButton from "@/components/backButton";
import LinearBackground from "@/components/linearBackground";
import { Redirect, useRouter } from "expo-router";
import PayMethodsCard from "@/components/payMethodsCard";
import Card from "@/components/Card";
import CardStack from "@/components/cardStack";
import MobileMoneyCard from "@/components/mobileMoneyCard";
import Button from "@/components/button";
import VisaIcon from "@/components/VisaCardIcon";
import { useEffect, useRef, useState } from "react";
import MastercardIcon from "@/components/masteCardIcon";
import { CardDetails, PaymentMethodId, TicketType } from "@/interface";
import { getMovie, movieTitle, useAppStore } from "@/store";
import { SEAT_PRICE, formatRwf, formatShortDate, formatTime } from "@/utils";

const emptyCard: CardDetails = { number: "", expiry: "", cvc: "" };

const cardError = ({ number, expiry, cvc }: CardDetails) => {
  if (number.replace(/\s/g, "").length !== 16)
    return "Enter the 16-digit card number.";
  const [mm, yy] = expiry.split("/").map(Number);
  if (!mm || mm > 12 || yy === undefined || Number.isNaN(yy))
    return "Enter the expiry date as MM/YY.";
  const expiresEnd = new Date(2000 + yy, mm, 1); // first day after expiry month
  if (expiresEnd <= new Date()) return "This card has expired.";
  if (cvc.length !== 3) return "Enter the 3-digit CVC.";
  return null;
};

// Number typed after the fixed +250 prefix: 9 digits.
const phoneError = (method: PaymentMethodId, phone: string) => {
  const prefixes = method === "mtn" ? ["78", "79"] : ["72", "73"];
  if (phone.length !== 9 || !prefixes.some((p) => phone.startsWith(p)))
    return `Enter the 9 digits of a ${
      method === "mtn" ? "MTN" : "Airtel"
    } number starting with ${prefixes.join(" or ")}.`;
  return null;
};

const Header = ({ onBack }: { onBack: () => void }) => (
  <View className="flex-row px-1 pt-16 items-center">
    <BackButton onPress={onBack} />
    <View className="flex-1 items-center">
      <Text className="text-white font-poppins-bold text-sm">
        Payment method
      </Text>
    </View>
    <View style={{ width: 48 }} />
  </View>
);

/** "Paid" design: grey sheet sliding up over the payment screen. */
const SuccessSheet = ({
  ticket,
  onHome,
  onTickets,
}: {
  ticket: TicketType;
  onHome: () => void;
  onTickets: () => void;
}) => {
  const slide = useRef(new Animated.Value(500)).current;
  useEffect(() => {
    Animated.spring(slide, {
      toValue: 0,
      useNativeDriver: Platform.OS !== "web",
      friction: 9,
    }).start();
  }, [slide]);

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.35)",
      }}
    >
      {/* Plain style here: NativeWind does not style Animated.View. */}
      <Animated.View
        style={{
          position: "absolute",
          top: "36%",
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#D9D9D9",
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          paddingHorizontal: 24,
          paddingTop: 40,
          paddingBottom: 48,
          alignItems: "center",
          transform: [{ translateY: slide }],
        }}
        accessibilityViewIsModal
      >
        <View className="w-24 h-24 rounded-full bg-[#5FC456] items-center justify-center">
          <MaterialCommunityIcons name="check" size={64} color="white" />
        </View>
        <Text className="text-black font-roboto-bold text-lg text-center mt-6">
          Thank you for{"\n"}your tickets
        </Text>
        <Text className="text-[#777] font-roboto-bold text-base mt-4">
          Enjoy your movie!
        </Text>
        <Text className="text-[#555] font-roboto text-xs text-center mt-3">
          {ticket.movieTitle} · {formatShortDate(ticket.date)},{" "}
          {formatTime(ticket.time)} · Seats {ticket.seats.join(", ")}
        </Text>

        <View className="flex-1" />

        <TouchableOpacity onPress={onTickets} className="mb-4">
          <Text className="text-primary font-roboto-bold text-sm underline">
            View my tickets
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onHome}
          activeOpacity={0.85}
          className="w-full"
          style={{
            shadowColor: "#000",
            shadowOpacity: 0.3,
            shadowRadius: 6,
            shadowOffset: { width: 0, height: 4 },
            borderRadius: 20,
          }}
        >
          <LinearGradient
            colors={["#0D1F42", "#000"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="py-4 rounded-[20px] items-center"
          >
            <Text className="text-white font-poppins-bold text-base">
              Go back home
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const Payments = () => {
  const route = useRouter();
  const booking = useAppStore((state) => state.booking);
  const user = useAppStore((state) => state.user);
  const confirmPayment = useAppStore((state) => state.confirmPayment);

  const [selected, setSelected] = useState<PaymentMethodId | null>(null);
  const [card, setCard] = useState<CardDetails>(emptyCard);
  const [phone, setPhone] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paidTicket, setPaidTicket] = useState<TicketType | null>(null);

  const goBack = () =>
    route.canGoBack() ? route.back() : route.replace("/seats");

  if (paidTicket) {
    // The booking is cleared once paid, so the sheet sits over the method list.
    return (
      <View className="flex-1 bg-black">
        <LinearBackground />
        <View className="mx-4">
          <Header onBack={() => route.replace("/")} />
          <PayMethodsCard
            selected={paidTicket.paymentMethod}
            onSelect={() => {}}
          />
        </View>
        <SuccessSheet
          ticket={paidTicket}
          onHome={() => route.replace("/")}
          onTickets={() => route.replace("/tickets")}
        />
      </View>
    );
  }

  const movie = booking ? getMovie(booking.movieId) : undefined;
  if (!booking || !movie || booking.seats.length === 0) {
    // While paying, the booking is cleared a moment before the success sheet.
    if (processing) return <View className="flex-1 bg-black" />;
    return <Redirect href="/" />;
  }

  const total = booking.seats.length * SEAT_PRICE;
  const isCard = selected === "mastercard" || selected === "visa";
  const error = !selected
    ? null
    : isCard
    ? cardError(card)
    : phoneError(selected, phone);

  const handlePay = () => {
    if (!selected) return;
    if (error) {
      setShowErrors(true);
      return;
    }
    setProcessing(true);
    // No real payment provider yet: simulate the charge, then issue the ticket.
    setTimeout(() => {
      const ticket = confirmPayment(selected);
      setProcessing(false);
      if (ticket) setPaidTicket(ticket);
    }, 1500);
  };

  const holderName = user?.name || "Card holder";

  return (
    <View className="flex-1 bg-black">
      <LinearBackground />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1 mx-4"
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          <Header onBack={goBack} />

          <Text className="text-white/60 font-roboto text-xs text-center mt-3">
            {movieTitle(movie)} · {formatShortDate(booking.date)},{" "}
            {formatTime(booking.time)} · Seats{" "}
            {booking.seats.map((s) => s.number).join(", ")}
          </Text>

          <PayMethodsCard
            selected={selected}
            onSelect={(id) => {
              setSelected(id);
              setShowErrors(false);
            }}
          />

          {selected && (
            <CardStack>
              {selected === "mastercard" && (
                <Card
                  cardName="Master Card"
                  holderName={holderName}
                  colors={["#BC002E", "#000"]}
                  cardLogo={<MastercardIcon size={40} />}
                  value={card}
                  onChange={setCard}
                />
              )}
              {selected === "visa" && (
                <Card
                  cardName="Visa"
                  holderName={holderName}
                  colors={["#F7A21B", "#000"]}
                  cardLogo={<VisaIcon />}
                  value={card}
                  onChange={setCard}
                />
              )}
              {(selected === "mtn" || selected === "airtel") && (
                <MobileMoneyCard
                  providerName={
                    selected === "mtn" ? "MTN Mobile Money" : "Airtel Money"
                  }
                  colors={["#0D1F42", "#0B0B0B"]}
                  phone={phone}
                  onChange={setPhone}
                />
              )}
            </CardStack>
          )}

          {showErrors && error && (
            <Text className="text-red-400 font-roboto-medium text-sm mt-3 mx-2">
              {error}
            </Text>
          )}

          <View className="flex-row justify-between mx-4 pt-6">
            <Text className="text-white font-poppins-bold text-xs">
              Total Payment
            </Text>
            <Text className="text-white font-poppins-bold text-xs">
              {formatRwf(total)}
            </Text>
          </View>

          {selected &&
            (processing ? (
              <View className="flex-row justify-center items-center mt-8">
                <ActivityIndicator color="white" />
                <Text className="text-white font-roboto-medium ml-3">
                  Processing payment…
                </Text>
              </View>
            ) : (
              <Button name="Payment" onPress={handlePay} className="mt-8" />
            ))}

          <Text className="text-white/40 font-roboto text-xs text-center mt-4">
            Demo checkout: no money is charged and card details are not stored.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Payments;
