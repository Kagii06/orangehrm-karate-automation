package ui.tests;

import com.intuit.karate.junit5.Karate;

public class HRMOrangeTest {
    @Karate.Test
    Karate searchUser() {
        return Karate.run("TC01").relativeTo(getClass());
    }

    @Karate.Test
    Karate updateUser() {
        return Karate.run("TC02").relativeTo(getClass());
    }

    @Karate.Test
    Karate uploadPhoto() {
        return Karate.run("TC03").relativeTo(getClass());
    }

    @Karate.Test
    Karate addUser() {
        return Karate.run("TC04").relativeTo(getClass());
    }

    @Karate.Test
    Karate downloadFile() {
        return Karate.run("TC05").relativeTo(getClass());
    }
}
