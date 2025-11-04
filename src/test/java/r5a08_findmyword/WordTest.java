package r5a08_findmyword;

import org.junit.jupiter.api.Test; // REFACTORING: Plus besoin de @BeforeEach

import static org.junit.jupiter.api.Assertions.assertEquals;

public class WordTest {
    private void assertGuess(Word wordToTest, String attempt, Letter expected, int position) {
        // Act
        Score score = wordToTest.guess(attempt);
        Letter actual = score.letter(position);

        // Assert
        assertEquals(expected, actual);
    }

    @Test
    public void should_check_one_incorrect_letter() {
        // Arrange (Préparer)
        Word uneLettre = new Word("A");

        // Act / Assert
        assertGuess(uneLettre, "B", Letter.INCORRECT, 0);
        System.out.println("\nTest : lettre incorrecte passé");
    }


    // Test de vérification pour une lettre correcte
    @Test
    public void should_check_one_correct_letter() {
        // Arrange
        Word uneLettre = new Word("A");

        // Act / Assert
        assertGuess(uneLettre, "A", Letter.CORRECT, 0);
        System.out.println("\nTest : lettre correcte à la bonne position passé");
    }

    @Test
    public void should_check_one_correct_letter_but_wrong_position() {
        // Arrange
        Word deuxLettre = new Word("BA");

        // Act / Assert
        assertGuess(deuxLettre, "AB", Letter.PART_CORRECT, 0);
        System.out.println("\nTest : lettre correcte mais à la mauvaise position passé");
    }

    @Test
    public void should_check_multiple_incorrect_letters() {
        // Arrange
        Word plusieursLettre = new Word("TEST");

        // Act / Assert
        assertGuess(plusieursLettre, "BBBB", Letter.INCORRECT, 0);
        System.out.println("\nTest : toutes les lettres sont incorrectes passé");
    }
}