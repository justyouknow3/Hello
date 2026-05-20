<?php
include 'db.php';

$projects = mysqli_query($conn, "SELECT * FROM projects ORDER BY id DESC");
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
  <h1>My Portfolio</h1>
  <p>Web Developer & Designer</p>
</header>

<section class="projects">
  <h2>Projects</h2>

  <div class="project-grid">

    <?php while($row = mysqli_fetch_assoc($projects)) { ?>

      <div class="project-card">
        <img src="uploads/<?php echo $row['image']; ?>" alt="">

        <div class="content">
          <h3><?php echo $row['title']; ?></h3>

          <p><?php echo $row['description']; ?></p>

          <a href="<?php echo $row['github_link']; ?>" target="_blank">
            View Project
          </a>
        </div>
      </div>

    <?php } ?>

  </div>
</section>

<section class="contact">
  <h2>Contact Me</h2>

  <form action="contact.php" method="POST">

    <input type="text" name="name" placeholder="Your Name" required>

    <input type="email" name="email" placeholder="Your Email" required>

    <textarea name="message" placeholder="Your Message" required></textarea>

    <button type="submit">Send Message</button>

  </form>
</section>

</body>
</html>