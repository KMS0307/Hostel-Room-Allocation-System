
public class TripleRoom extends Room {

    public TripleRoom(int roomNumber) {
        super(roomNumber, 3, 4500, RoomType.TRIPLE);
    }

    @Override
    public void displayRoomDetails() {
        System.out.println("Room Number: " + getRoomNumber());
        System.out.println("Room Type: Triple");
        System.out.println("Capacity: " + getCapacity());
        System.out.println("Occupied Beds: " + getOccupiedBeds());
        System.out.println("Available Beds: " + getAvailableBeds());
        System.out.println("Monthly Fee: Rs." + getMonthlyFee());
    }
}
