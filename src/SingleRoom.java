
public class SingleRoom extends Room {

    public SingleRoom(int roomNumber) {
        super(roomNumber, 1, 8000, RoomType.SINGLE);
    }

    @Override
    public void displayRoomDetails() {
        System.out.println("Room Number: " + getRoomNumber());
        System.out.println("Room Type: Single");
        System.out.println("Capacity: " + getCapacity());
        System.out.println("Occupied Beds: " + getOccupiedBeds());
        System.out.println("Available Beds: " + getAvailableBeds());
        System.out.println("Monthly Fee: Rs." + getMonthlyFee());
    }
}
