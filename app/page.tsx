import { Button } from "@/components/ui/button";
import UserButton from "@/modules/auth/components/user-button";

<<<<<<< Updated upstream
export default function Home() {
=======
export default async function Home() {
>>>>>>> Stashed changes
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <Button className="mt-4" >
        Get started
      </Button>
      <UserButton />
      

    </div>
  );
}
