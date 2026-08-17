package com.fxec.smartparkingsystem.review;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @PostMapping
    public ResponseEntity<Review> addReview(@RequestBody Review review) {
        return ResponseEntity.ok(reviewRepository.save(review));
    }

    @GetMapping("/enterprise/{enterpriseId}")
    public ResponseEntity<List<Review>> getReviewsByEnterprise(@PathVariable Long enterpriseId) {
        return ResponseEntity.ok(reviewRepository.findByEnterpriseId(enterpriseId));
    }
}
