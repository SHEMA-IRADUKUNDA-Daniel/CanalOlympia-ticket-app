import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import BackButton from "@/components/backButton";
import LinearBackground from "@/components/linearBackground";
import { Redirect, useRouter } from "expo-router";
import PayMethodsCard from "@/components/payMethodsCard";
import Card from "@/components/Card";
import MobileMoneyCard from "@/components/mobileMoneyCard";
import Button from "@/components/button";
import VisaIcon from "@/components/VisaCardIcon";
import { useState } from "react";
import MastercardIcon from "@/components/masteCardIcon";
import MTNIcon from "@/components/mtnIcon";
import AirtelIcon from "@/components/airtelIcon";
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
  const now = new Date();
  const expiresEnd = new Date(2000 + yy, mm, 1); // first day after expiry month
  if (expiresEnd <= now) return "This card has expired.";
  if (cvc.length !== 3) return "Enter the 3-digit CVC.";
  return null;
};

const phoneError = (method: PaymentMethodId, phone: string) => {
  const prefixes = method === "mtn" ? ["078", "079"] : ["072", "073"];
  if (phone.length !== 10 || !prefixes.some((p) => phone.startsWith(p)))
    return `Enter a ${method === "mtn" ? "MTN" : "Airtel"} number starting with ${prefixes.join(" or ")}.`;
  return null;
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

  if (paidTicket) {
    return (
      <View className="flex-1 bg-black">
        <LinearBackground />
        <View className="flex-1 justify-center items-center px-6">
          <Ionicons name="checkmark-circle" size={96} color="#BC002E" />
          <Text className="text-white font-poppins-bold text-xl mt-6">
            Payment successful
          </Text>
          <Text className="text-white/80 font-roboto text-sm text-center mt-3">
            {paidTicket.movieTitle}
            {"\n"}
            {formatShortDate(paidTicket.date)} at {formatTime(paidTicket.time)}{" "}
            · Seats {paidTicket.seats.join(", ")}
          </Text>
          <View className="w-full mt-8">
            <Button
              name="View my tickets"
              onPress={() => route.replace("/tickets")}
            />
            <Button name="Back to home" onPress={() => route.replace("/")} />
          </View>
        </View>
      </View>
    );
  }

  const movie = booking ? getMovie(booking.movieId) : undefined;
  if (!booking || !movie || booking.seats.length === 0) {
    // While paying, the booking is cleared a moment before the success screen.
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
          className="flex-1 mx-3"
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-row px-1 pt-20 items-center">
            <BackButton
              onPress={() =>
                route.canGoBack() ? route.back() : route.replace("/seats")
              }
            />

            <View className="flex-1 items-center">
              <Text className="text-white font-poppins-bold text-base">
                Payment
              </Text>
            </View>
            <View style={{ width: 48 }} />
          </View>

          <View className="bg-primary rounded-2xl p-4 mt-6">
            <Text className="text-white font-poppins-bold text-sm">
              {movieTitle(movie)}
            </Text>
            <Text className="text-white/70 font-roboto text-xs mt-1">
              {formatShortDate(booking.date)} · {formatTime(booking.time)} ·
              Seats {booking.seats.map((s) => s.number).join(", ")}
            </Text>
          </View>

          <PayMethodsCard
            selected={selected}
            onSelect={(id) => {
              setSelected(id);
              setShowErrors(false);
            }}
          />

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
              colors={["#1A1F71", "#000"]}
              cardLogo={<VisaIcon />}
              value={card}
              onChange={setCard}
            />
          )}

          {selected === "mtn" && (
            <MobileMoneyCard
              providerName="MTN Mobile Money"
              colors={["#0D1F42", "#000"]}
              logo={<MTNIcon />}
              phone={phone}
              onChange={setPhone}
            />
          )}

          {selected === "airtel" && (
            <MobileMoneyCard
              providerName="Airtel Money"
              colors={["#0D1F42", "#000"]}
              logo={<AirtelIcon />}
              phone={phone}
              onChange={setPhone}
            />
          )}

          {showErrors && error && (
            <Text className="text-red-400 font-roboto-medium text-sm mt-3 mx-2">
              {error}
            </Text>
          )}

          <View className="flex-row justify-between mx-2 pt-5">
            <Text className="text-white font-poppins-bold text-sm">
              Total payment ({booking.seats.length} ×{" "}
              {formatRwf(SEAT_PRICE)})
            </Text>
            <Text className="text-white font-poppins-bold text-sm">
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
              <Button name={`Pay ${formatRwf(total)}`} onPress={handlePay} />
            ))}

          <Text className="text-white/50 font-roboto text-xs text-center mt-4">
            Demo checkout: no money is charged and card details are not stored.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Payments;
