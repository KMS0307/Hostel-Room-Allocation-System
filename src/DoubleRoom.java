
public class DoubleRoom extends Room {

    public DoubleRoom(int roomNumber) {
        super(roomNumber, 2, 6000, RoomType.DOUBLE);
    }

    @Override
    public void displayRoomDetails() {
        System.out.println("Room Number: " + getRoomNumber());
        System.out.println("Room Type: Double");
        System.out.println("Capacity: " + getCapacity());
        System.out.println("Occupied Beds: " + getOccupiedBeds());
        System.out.println("Available Beds: " + getAvailableBeds());
        System.out.println("Monthly Fee: Rs." + getMonthlyFee());
    }
}
